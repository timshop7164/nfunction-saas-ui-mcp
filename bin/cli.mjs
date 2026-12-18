#!/usr/bin/env node
import { readFile } from "node:fs/promises"
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js"
import { createUiMcpServer } from "../lib/server.mjs"
import { loadCatalog } from "../lib/catalog.mjs"

try {
  const pkg = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"))
  const args = process.argv.slice(2)
  if (args.length > 1 || (args.length && !["--help", "--version", "--check"].includes(args[0]))) throw Error("Unknown argument; use --help")
  if (args[0] === "--help") {
    console.log(`${pkg.name} ${pkg.version}\nUsage: ${pkg.name} [--help|--version|--check]\nDefault: read-only stdio MCP; no model, checkout or web server needed.\nOptional LAB_REGISTRY_URL enables install-command hints for your hosted shadcn registry.`)
  } else if (args[0] === "--version") console.log(pkg.version)
  else if (args[0] === "--check") {
    const catalog = await loadCatalog()
    const counts = {}
    for (const item of catalog.entries.values()) counts[item.kind ?? item.type] = (counts[item.kind ?? item.type] ?? 0) + 1
    console.log(JSON.stringify({ package: pkg.name, version: pkg.version, blocks: catalog.list().length, entries: catalog.entries.size, counts, status: "ok" }))
  } else {
    const server = await createUiMcpServer({ version: pkg.version })
    await server.connect(new StdioServerTransport())
    for (const signal of ["SIGINT", "SIGTERM"]) process.once(signal, () => { void server.close().finally(() => process.exit(0)) })
  }
} catch (error) {
  console.error("SaaS UI MCP:", error.message)
  process.exitCode = 1
}
