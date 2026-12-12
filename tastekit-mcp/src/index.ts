#!/usr/bin/env node
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createServer, VERSION } from "./server.js";
import { startUpdateCheck } from "./lib/update-check.js";

const server = createServer();
await server.connect(new StdioServerTransport());
console.error("TasteKit MCP running on stdio");
void startUpdateCheck(VERSION);
