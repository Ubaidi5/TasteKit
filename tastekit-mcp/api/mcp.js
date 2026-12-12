// Vercel serverless function: the hosted TasteKit MCP server.
// vercel.json rewrites /mcp (and / for the health check) here; the build compiles src/ to dist/.
import { handleMcpHttp } from "../dist/http-handler.js";

export default function handler(req, res) {
  return handleMcpHttp(req, res);
}
