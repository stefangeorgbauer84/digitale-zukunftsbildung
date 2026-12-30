import { SITE } from "@/lib/seiten-markdown";

export const dynamic = "force-static";

/** Verzeichnis der öffentlichen Schnittstellen nach RFC 9727. */
export function GET() {
  const linkset = [{ anchor: `${SITE}/api/mcp`, "service-doc": [{ href: `${SITE}/llms.txt`, type: "text/plain" }] }];
  return new Response(JSON.stringify({ linkset }, null, 2), {
    headers: { "Content-Type": 'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"' },
  });
}
