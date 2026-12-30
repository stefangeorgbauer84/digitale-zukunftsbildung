/** Kleine Volltextsuche (BM25) ohne Abhängigkeiten. Getrennt von den Inhalten, damit sie testbar bleibt. */
export type Dokument = { id: string; titel: string; kurz: string; text: string };

const STOPP = new Set(
  ("der die das den dem des ein eine einen einem einer und oder aber ist sind war wird werden was wer wie wo wann warum welche welcher welches " +
    "ich wir sie ihr ihre ihren unser unsere man mit ohne von vom zu zum zur im in am an auf aus bei fuer nach ueber unter als auch nicht kein keine es gibt braucht " +
    "muss muessen kann koennen soll hat haben the a an and or is are was were be what who how where when why which we you our your with without of to in on at for from by do does need can it create make get")
    .split(" "),
);

export function woerter(s: string) {
  return s
    .toLowerCase()
    .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/₂/g, "2")
    .replace(/\baustria\b/g, "oesterreich").replace(/\bgermany\b/g, "deutschland")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 1 && !STOPP.has(w));
}

/** Gleiche Wortform zählt voll, gleicher Wortanfang halb („EPD“/„EPDs“, „Ökobilanz“/„Ökobilanzen“, „Batterie“/„Batteriepass“). */
const passt = (wort: string, begriff: string) => {
  if (wort === begriff) return 1;
  if (begriff.length < 3 || wort.length < 3) return 0;
  const kurz = wort.length < begriff.length ? wort : begriff;
  const lang = kurz === wort ? begriff : wort;
  return lang.startsWith(kurz) && (kurz.length >= 5 || lang.length - kurz.length <= 2) ? 0.5 : 0;
};

export function suchmaschine(dokumente: Dokument[]) {
  // Titel zählt fünffach, Kurzbeschreibung zweifach.
  const index = dokumente.map((d) => {
    const zahl = new Map<string, number>();
    let laenge = 0;
    for (const [teil, gewicht] of [[d.titel, 5], [d.kurz, 2], [d.text, 1]] as const)
      for (const w of woerter(teil)) {
        zahl.set(w, (zahl.get(w) ?? 0) + gewicht);
        laenge += gewicht;
      }
    return { d, zahl, laenge };
  });
  const mittel = index.reduce((s, x) => s + x.laenge, 0) / (index.length || 1);

  return (frage: string, anzahl: number) => {
    const begriffe = [...new Set(woerter(frage))].slice(0, 24);
    const punkte = index.map(() => 0);
    for (const b of begriffe) {
      const tf = index.map(({ zahl }) => {
        let n = 0;
        for (const [w, z] of zahl) n += z * passt(w, b);
        return n;
      });
      const df = tf.filter(Boolean).length;
      if (!df) continue;
      const idf = Math.log(1 + (index.length - df + 0.5) / (df + 0.5));
      tf.forEach((n, i) => {
        punkte[i] += (idf * n * 2.2) / (n + 1.2 * (0.25 + (0.75 * index[i].laenge) / mittel));
      });
    }
    return index
      .map((x, i) => ({ d: x.d, p: punkte[i] }))
      .filter((x) => x.p > 0)
      .sort((a, b) => b.p - a.p)
      .slice(0, anzahl)
      .map((x) => x.d);
  };
}
