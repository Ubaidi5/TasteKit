// The Streamable HTTP request handler, shared by the local HTTP server (http.ts) and the
// hosted deployment (api/mcp.js on Vercel). Stateless: a fresh MCP server per request,
// no sessions, no auth. Every deploy of main is the version every hosted user gets.
import type { IncomingMessage, ServerResponse } from "node:http";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { createServer, VERSION } from "./server.js";

// "/tastekit" is the published path on the shared KarachiSol MCP host (mcp.karachisol.com/tastekit);
// "/mcp" is the original path on taste-kit.vercel.app and keeps working; "/api/mcp" is where Vercel's rewrite lands if the original URL isn't kept.
const MCP_PATHS = new Set(["/mcp", "/tastekit", "/api/mcp"]);

async function readJson(req: IncomingMessage): Promise<unknown> {
  // Vercel's Node runtime may already have parsed the body (and drained the stream).
  const pre = (req as IncomingMessage & { body?: unknown }).body;
  if (pre !== undefined && pre !== null && typeof pre === "object") return pre;
  if (typeof pre === "string") return JSON.parse(pre || "{}");
  const chunks: Buffer[] = [];
  for await (const c of req) chunks.push(c as Buffer);
  return JSON.parse(Buffer.concat(chunks).toString() || "{}");
}

export async function handleMcpHttp(req: IncomingMessage, res: ServerResponse): Promise<void> {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "content-type, mcp-session-id, mcp-protocol-version");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
  if (req.method === "OPTIONS") return void res.writeHead(204).end();

  const url = new URL(req.url ?? "/", "http://localhost");
  if (url.pathname === "/" || url.pathname === "/health") {
    res.writeHead(200, { "content-type": "application/json" });
    return void res.end(JSON.stringify({ name: "tastekit-mcp", version: VERSION, mcp: "/mcp" }));
  }
  if (!MCP_PATHS.has(url.pathname)) return void res.writeHead(404).end("Not found");

  // Someone opened the MCP URL in a browser: send them to the page that explains how to add it.
  // MCP clients never ask for text/html (their GET asks for text/event-stream), so they still get the 405 below.
  if (req.method === "GET" && /text\/html/.test(req.headers.accept ?? "")) {
    res.writeHead(302, { location: "/" });
    return void res.end();
  }
  if (req.method !== "POST") {
    res.writeHead(405, { "content-type": "application/json", allow: "POST" });
    return void res.end(JSON.stringify({ jsonrpc: "2.0", error: { code: -32000, message: "Method not allowed (stateless server)" }, id: null }));
  }

  try {
    const body = await readJson(req);
    const server = createServer();
    const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
    res.on("close", () => { transport.close(); server.close(); });
    await server.connect(transport);
    await transport.handleRequest(req, res, body);
  } catch (err) {
    console.error(err);
    if (!res.headersSent) {
      res.writeHead(500, { "content-type": "application/json" });
      res.end(JSON.stringify({ jsonrpc: "2.0", error: { code: -32603, message: "Internal error" }, id: null }));
    }
  }
}
