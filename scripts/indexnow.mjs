/**
 * Meldet alle URLs aus der Live-Sitemap per IndexNow (Bing, Yandex, Seznam, Naver; Copilot nutzt den Bing-Index).
 * Aufruf nach einem Deploy: node scripts/indexnow.mjs
 * Der Schlüssel liegt öffentlich unter /5f2ba66b2a3ae91dd409c58169db9990.txt, wie IndexNow es verlangt.
 */
const KEY = "5f2ba66b2a3ae91dd409c58169db9990";
const HOST = "www.digitale-zukunftsbildung.eu";
const sitemap = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${urlList.length} URLs gemeldet, Status ${res.status}`);
if (!res.ok) process.exit(1);
