#!/usr/bin/env node
import { createInterface } from "node:readline";
import { iconNames } from "../src/icons.js";

const components = [
  { name: "shell", description: "Nuxt/Vue application shell with theme and slots", command: "kryptaren-ui add shell" },
  { name: "sidebar", description: "Five sidebar variants with shared mobile navigation", command: "kryptaren-ui add sidebar" },
  { name: "theme", description: "Safir theme attributes and project accent validation", command: "kryptaren-ui add theme" },
  { name: "icons", description: "Original Kryptaren SVG path icon API", command: "kryptaren-ui add icons" },
  { name: "shields", description: "Accessible Kryptaren security shield", command: "kryptaren-ui add shields" },
  { name: "data-views", description: "DataViewShell, DataGrid, Kanban, Gallery, SchemaForm, Calendar, Timeline and Details", command: "import from @kryptaren/ui-kit/react or /vue" },
  { name: "charts", description: "22 SVG chart geometry types with accessible tables", command: "React: { Chart } from @kryptaren/ui-kit/react; Vue: { KryptarenChart } from @kryptaren/ui-kit/vue" },
  { name: "pickers", description: "IconEmojiPicker and local MIT FlagPicker", command: "React: import { FlagPicker } from '@kryptaren/ui-kit/react'; Vue: import { KryptarenFlagPicker } from '@kryptaren/ui-kit/vue'" }
];
const reply = (id, result) => process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id, result }) + "\n");
const error = (id, code, message) => process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id, error: { code, message } }) + "\n");
const serverInfo = { name: "kryptaren-ui", version: "0.1.0" };
createInterface({ input: process.stdin }).on("line", line => {
  let req; try { req = JSON.parse(line); } catch { return; }
  if (req.method === "notifications/initialized") return;
  if (req.method === "initialize") return reply(req.id, { protocolVersion: "2024-11-05", capabilities: { tools: {} }, serverInfo });
  if (req.method === "tools/list") return reply(req.id, { tools: [
    { name: "search_components", description: "Search original Kryptaren adapters", inputSchema: { type: "object", properties: { query: { type: "string" } }, required: ["query"] } },
    { name: "search_icons", description: "Search original Kryptaren icon names", inputSchema: { type: "object", properties: { query: { type: "string" } }, required: ["query"] } },
    { name: "list_components", description: "List original Kryptaren adapters", inputSchema: { type: "object", properties: {} } }
  ] });
  if (req.method !== "tools/call") return error(req.id, -32601, "Method not found");
  const name = req.params?.name, query = String(req.params?.arguments?.query ?? "").toLowerCase();
  if (name === "list_components") return reply(req.id, { content: [{ type: "text", text: JSON.stringify(components) }] });
  if (name === "search_components") return reply(req.id, { content: [{ type: "text", text: JSON.stringify(components.filter(x => `${x.name} ${x.description}`.toLowerCase().includes(query))) }] });
  if (name === "search_icons") return reply(req.id, { content: [{ type: "text", text: JSON.stringify(iconNames.filter(x => x.includes(query))) }] });
  return error(req.id, -32602, "Unknown tool");
});
