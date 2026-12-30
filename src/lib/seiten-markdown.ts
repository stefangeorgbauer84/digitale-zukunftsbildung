import TurndownService from "turndown";
import sitemap from "@/app/sitemap";
import { suchmaschine } from "@/lib/volltextsuche";

export const SITE = "https://www.digitale-zukunftsbildung.eu";

/**
 * Markdown-Fassung der öffentlichen Seiten für KI-Assistenten.
 * Quelle ist immer das ausgelieferte HTML der Seite, es gibt keinen zweiten Text zu pflegen.
 */

/** Nur diese Pfade werden gelesen: alles aus der Sitemap. Interne Bereiche stehen dort nicht. */
export const OEFFENTLICHE_PFADE = new Set(sitemap().map((e) => e.url.slice(SITE.length) || "/"));

/** "/produkte/epd/" und "produkte/epd" werden zu "/produkte/epd"; "" und "/index" zu "/". */
export function normPfad(pfad: string) {
  const p = "/" + pfad.replace(/^\/+|\/+$/g, "");
  return p === "/index" ? "/" : p;
}

/** Auf Vercel immer die feste Produktionsadresse, lokal der eigene Server. */
export const herkunft = (req: Request) => (process.env.VERCEL ? SITE : new URL(req.url).origin);

const ENTFERNEN = new Set(["SCRIPT", "STYLE", "SVG", "FORM", "IFRAME", "NOSCRIPT", "TEMPLATE", "VIDEO", "INPUT", "SELECT", "NAV"]);
const eineZeile = (s: string) => s.replace(/\s+/g, " ").trim();

const td = new TurndownService({ headingStyle: "atx", bulletListMarker: "-", codeBlockStyle: "fenced" });
td.addRule("ueberschrift", {
  filter: ["h1", "h2", "h3", "h4", "h5", "h6"],
  replacement: (inhalt, n) => `\n\n${"#".repeat(Number(n.nodeName[1]))} ${eineZeile(inhalt)}\n\n`,
});
td.addRule("begriff", { filter: "dt", replacement: (inhalt) => `\n\n${eineZeile(inhalt)}: ` });
td.addRule("beschreibung", { filter: "dd", replacement: (inhalt) => `${eineZeile(inhalt)}\n\n` });
td.addRule("tabelle", {
  filter: "table",
  replacement: (_, n) => {
    const zeilen = Array.from((n as HTMLElement).querySelectorAll("tr"), (tr) =>
      Array.from(tr.querySelectorAll("th,td"), (z) => eineZeile(z.textContent ?? "").replace(/\|/g, "\\|")),
    );
    if (!zeilen.length) return "";
    const [kopf, ...rest] = zeilen.map((z) => `| ${z.join(" | ")} |`);
    return `\n\n${[kopf, `|${" --- |".repeat(zeilen[0].length)}`, ...rest].join("\n")}\n\n`;
  },
});
td.addRule("link", {
  filter: (n) => n.nodeName === "A" && !!n.getAttribute("href"),
  replacement: (inhalt, n) => {
    const text = inhalt.trim();
    const ziel = (n as HTMLElement).getAttribute("href")!;
    if (!text || ziel.startsWith("#")) return inhalt;
    const url = ziel.startsWith("/") ? SITE + ziel : ziel;
    // Verlinkte Blöcke mit Überschrift: Text stehen lassen, Adresse darunter.
    return text.includes("\n") ? `\n\n${text}\n\n${url}\n\n` : `[${text}](${url})`;
  },
});

// Aufklappbare Fragen stehen in <button aria-expanded>. Ohne sie blieben nur Antworten ohne Frage übrig.
td.addRule("frage", {
  filter: "button",
  replacement: (inhalt, n) => (/^(H[1-6]|DT)$/.test(n.parentNode?.nodeName ?? "") ? inhalt : `\n\n**${eineZeile(inhalt)}**\n\n`),
});
// Bilder als Alternativtext (z. B. Partnernamen), ohne Bildadresse.
td.addRule("bild", { filter: "img", replacement: (_, n) => (n as HTMLElement).getAttribute("alt") ?? "" });
// Zuletzt hinzugefügt, damit die Regel vor allen anderen greift (td.remove() käme erst nach den Standardregeln).
td.addRule("weg", { filter: (n) => ENTFERNEN.has(n.nodeName.toUpperCase()) || (n.nodeName === "BUTTON" && !n.hasAttribute("aria-expanded")) || n.getAttribute("aria-hidden") === "true", replacement: () => "" });

const ENTITAETEN: Record<string, string> = { amp: "&", quot: '"', "#x27": "'", "#39": "'", lt: "<", gt: ">" };
const entschluesseln = (s: string) => s.replace(/&(#?\w+);/g, (ganz, n) => ENTITAETEN[n] ?? ganz);

/** Wandelt das HTML einer Seite in Markdown um. null, wenn es kein <main> gibt. */
export function htmlZuMarkdown(html: string, url: string) {
  // Nur optisch getrennte Elemente (eigene Zeile, Abstand per CSS) brauchen im Text ein Leerzeichen.
  const main = html.match(/<main[\s\S]*<\/main>/)?.[0].replace(/(<\/(?:span|a|dt|dd)>)(?=<(?:span|a)\b)/g, "$1 ").replace(/(?=<span class="ml-)/g, " ");
  if (!main) return null;
  const titel = entschluesseln(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
  const beschreibung = entschluesseln(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
  const text = td.turndown(main).replace(/\u00AD/g, "").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  const kopf = ["---", `title: ${JSON.stringify(titel)}`, `description: ${JSON.stringify(beschreibung)}`, `url: ${url}`, "---"].join("\n");
  return { titel, beschreibung, text, markdown: `${kopf}\n\n${text}\n` };
}

/** Zwischenspeicher je Serverinstanz, höchstens ein Eintrag je Sitemap-Pfad. */
const gelesen = new Map<string, { seite: NonNullable<ReturnType<typeof htmlZuMarkdown>>; zeit: number }>();

/** Liest eine öffentliche Seite als Markdown. null bei unbekanntem Pfad oder Fehler der Seite. */
export async function seiteLesen(pfad: string, origin: string) {
  const p = normPfad(pfad);
  if (!OEFFENTLICHE_PFADE.has(p)) return null;
  const bekannt = gelesen.get(p);
  if (bekannt && Date.now() - bekannt.zeit < 3_600_000) return bekannt.seite;
  const r = await fetch(origin + p, { headers: { accept: "text/html" }, cache: "no-store" });
  if (!r.ok) return null;
  const seite = htmlZuMarkdown(await r.text(), p === "/" ? SITE : SITE + p);
  if (seite) gelesen.set(p, { seite, zeit: Date.now() });
  return seite;
}

let index: { suche: Promise<ReturnType<typeof suchmaschine>>; zeit: number } | undefined;

async function indexBauen(origin: string) {
  const seiten = await Promise.all(
    [...OEFFENTLICHE_PFADE].map(async (id) => ({ id, seite: await seiteLesen(id, origin).catch(() => null) })),
  );
  // Unvollständigen Index beim nächsten Aufruf neu bauen, sonst fehlt eine Seite eine Stunde lang.
  if (seiten.some((s) => !s.seite)) index = undefined;
  return suchmaschine(seiten.flatMap(({ id, seite }) => (seite ? [{ id, titel: seite.titel, kurz: seite.beschreibung, text: seite.text }] : [])));
}

/** Volltextsuche über alle Seiten der Sitemap. Gleichzeitige erste Aufrufe teilen sich denselben Aufbau; er gilt eine Stunde je Serverinstanz. */
export async function seitenSuchen(frage: string, origin: string) {
  if (!index || Date.now() - index.zeit > 3_600_000) index = { suche: indexBauen(origin), zeit: Date.now() };
  return (await index.suche)(frage, 8).map(treffer);
}

const treffer = (d: { id: string; titel: string; kurz: string }) => ({ id: d.id, title: d.titel, url: SITE + d.id, text: d.kurz.slice(0, 300) });
