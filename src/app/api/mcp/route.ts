import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { z } from "zod";
import { createRateLimiter, getClientIp } from "@/lib/api";
import { herkunft, normPfad, seiteLesen, seitenSuchen, SITE } from "@/lib/seiten-markdown";

/**
 * Öffentlicher, nur lesender MCP-Server für die Inhalte der Website (Streamable HTTP, zustandslos, ohne Schlüssel).
 * "search" und "fetch" heißen und antworten so, wie ChatGPT es für Quellenangaben verlangt
 * (https://developers.openai.com/api/docs/mcp).
 */
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id",
};
const zuViele = createRateLimiter(300, 60_000);
const NUR_LESEN = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };

function server(origin: string) {
  const s = new McpServer(
    { name: "digitale-zukunftsbildung", title: "Digitale Zukunftsbildung", version: "1.0.0", websiteUrl: SITE },
    {
      instructions:
        "Verein zur Entwicklung der digitalen Zukunftsbildung (Wien) mit dem Finanzbildungsprogramm Skills-UP! für Schulen in Österreich: Module, Simulationen, Lehrplanbezug je Schulform, Fragen und Antworten für Lehrkräfte. " +
        "Erst search, dann fetch mit der id des Treffers. Nenne die url als Quelle. Keine Anlageberatung.",
    },
  );

  s.registerTool(
    "search",
    {
      title: "Website durchsuchen",
      description: "Search the website of the Austrian non-profit behind Skills-UP!, a financial literacy programme for schools: modules, simulations, curriculum mapping by school type, FAQ for teachers. Durchsucht Programm, Schulformen, Lehrplanbezug und FAQ.",
      inputSchema: { query: z.string().min(1).max(300) },
      outputSchema: { results: z.array(z.object({ id: z.string(), title: z.string(), url: z.string(), text: z.string() })) },
      annotations: NUR_LESEN,
    },
    async ({ query }) => {
      const daten = { results: await seitenSuchen(query, origin) };
      return { structuredContent: daten, content: [{ type: "text", text: JSON.stringify(daten) }] };
    },
  );

  s.registerTool(
    "fetch",
    {
      title: "Seite lesen",
      description: "Read the full text of one public page as Markdown. Use the id of a search result, e.g. /faq. Liest eine öffentliche Seite vollständig.",
      inputSchema: { id: z.string().min(1).max(300) },
      outputSchema: { id: z.string(), title: z.string(), text: z.string(), url: z.string() },
      annotations: NUR_LESEN,
    },
    async ({ id }) => {
      const pfad = normPfad((id.startsWith(SITE) ? id.slice(SITE.length) : id).replace(/[?#].*$/, "").replace(/\.md$/, ""));
      const seite = await seiteLesen(pfad, origin);
      if (!seite) return { isError: true, content: [{ type: "text", text: `Keine öffentliche Seite unter ${pfad}. Bitte eine id aus search verwenden.` }] };
      const daten = { id: pfad, title: seite.titel, text: seite.text, url: SITE + pfad };
      return { structuredContent: daten, content: [{ type: "text", text: JSON.stringify(daten) }] };
    },
  );
  return s;
}

const fehler = (status: number, message: string) =>
  Response.json({ jsonrpc: "2.0", error: { code: -32600, message }, id: null }, { status, headers: CORS });

export async function POST(req: Request) {
  // Großzügig, weil viele Nutzer eines Assistenten über dieselbe Adresse kommen.
  if (zuViele(getClientIp(req))) return fehler(429, "Too many requests");
  const text = await req.text();
  if (text.length > 16_000) return fehler(413, "Request too large");
  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(text);
  } catch {
    return fehler(400, "Invalid JSON");
  }
  // Sammelaufrufe gibt es seit Protokollfassung 2025-06-18 nicht mehr; ein Aufruf darf nicht viele Abrufe auslösen.
  if (Array.isArray(parsedBody)) return fehler(400, "Batch requests are not supported");
  const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
  await server(herkunft(req)).connect(transport);
  const antwort = await transport.handleRequest(req, { parsedBody });
  for (const [k, v] of Object.entries(CORS)) antwort.headers.set(k, v);
  return antwort;
}

export const OPTIONS = () => new Response(null, { status: 204, headers: CORS });
