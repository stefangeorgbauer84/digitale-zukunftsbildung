import { herkunft, normPfad, OEFFENTLICHE_PFADE, seiteLesen, SITE } from "@/lib/seiten-markdown";

/**
 * Markdown-Fassung einer Seite. Erreichbar über die Rewrites in next.config.ts:
 * /faq.md (art=datei) oder /faq mit "Accept: text/markdown" (art=accept).
 * Pfad statt Query, weil req.url nach einem Rewrite die ursprüngliche Adresse zeigt.
 */
export async function GET(req: Request, { params }: { params: Promise<{ art: string; pfad?: string[] }> }) {
  const { art, pfad: teile = [] } = await params;
  const pfad = normPfad(teile.join("/"));
  const verhandelt = art === "accept";
  // Dieselbe Adresse liefert je nach Accept HTML oder Markdown: die verhandelte Antwort nie zwischenspeichern.
  const cache = verhandelt ? "private, no-store" : "public, max-age=0, s-maxage=86400";

  if (!OEFFENTLICHE_PFADE.has(pfad)) {
    // Seite ohne Markdown-Fassung (z. B. Impressum): zur normalen Seite schicken. Nichts durchreichen, damit deren
    // Sperren und Header gelten. "html" nimmt den Rewrite in next.config.ts aus dem Spiel.
    if (verhandelt) {
      return new Response(null, { status: 307, headers: { Location: `${encodeURI(pfad)}?html=1`, "Cache-Control": cache, Vary: "Accept" } });
    }
    return new Response("Nicht gefunden\n", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }

  const seite = await seiteLesen(pfad, herkunft(req));
  if (!seite) return new Response("Seite gerade nicht lesbar\n", { status: 502, headers: { "Cache-Control": "no-store" } });
  return new Response(seite.markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": cache,
      Vary: "Accept",
      Link: `<${SITE}${pfad}>; rel="canonical"`,
    },
  });
}
