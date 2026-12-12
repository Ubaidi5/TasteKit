#!/usr/bin/env node
// Remote (Streamable HTTP) entry point, so people can add TasteKit as a
// custom connector by URL (claude.ai, Claude Desktop, Cursor, ...).
// The same handler runs the hosted server on Vercel (api/mcp.js).
import { createServer as createHttpServer } from "node:http";
import { handleMcpHttp } from "./http-handler.js";

const PORT = Number(process.env.PORT ?? 3333);

createHttpServer((req, res) => void handleMcpHttp(req, res)).listen(PORT, () => console.error(`TasteKit MCP (HTTP) on http://localhost:${PORT}/mcp`));
