import { readFile } from "node:fs/promises"
import { createHash } from "node:crypto"

const digest = value => createHash("sha256").update(value).digest("hex")
const sourcePath = /^(src\/components\/(saas-ui-lab|ui)\/[a-z0-9-]+\.(tsx|css)|src\/(lib|hooks)\/[a-z0-9-]+\.ts|src\/theme\.css)$/
const safeUsagePath = path => typeof path === "string" && path.length <= 240 && (path === ".gitignore" || (/^[a-zA-Z0-9][a-zA-Z0-9_./-]*$/.test(path) && path.split("/").every(part => part && part !== "." && part !== "..")))
export function catalogFromSnapshot(snapshot) {
  if (![1,2].includes(snapshot.formatVersion) || !Array.isArray(snapshot.entries) || snapshot.entries.length > 2000) throw Error("Unsupported MCP catalog")
  const contentFor = file => {
    if (snapshot.formatVersion === 1) return file
    const content = snapshot.blobs?.[file.blob]
    if (typeof content !== "string" || digest(content) !== file.blob) throw Error("Invalid catalog blob")
    return { path: file.path, content }
  }
  const entries = new Map()
  for (const original of snapshot.entries) {
    const item = { ...original, files: original.files?.map(contentFor), usage: original.usage?.map(contentFor) }
    if (!/^[a-z][a-z0-9-]*$/.test(item.name) || entries.has(item.name) || typeof item.title !== "string" || typeof item.description !== "string" || typeof item.type !== "string" || typeof item.api !== "string") throw Error("Invalid MCP catalog entry")
    for (const key of ["dependencies", "registryDependencies"]) if (!Array.isArray(item[key]) || !item[key].every(value => typeof value === "string")) throw Error("Invalid dependencies")
    for (const key of ["files", "usage"]) {
      if (!Array.isArray(item[key]) || item[key].length > 30) throw Error("Invalid catalog files")
      const paths = new Set()
      for (const file of item[key]) {
        if (!(key === "files" ? sourcePath.test(file.path) : safeUsagePath(file.path)) || paths.has(file.path) || typeof file.content !== "string" || Buffer.byteLength(file.content) > 1_000_000) throw Error("Invalid catalog file")
        paths.add(file.path)
      }
    }
    entries.set(item.name, item)
  }
  return {
    entries,
    list(query = "") {
      const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
      return [...entries.values()].filter(item => item.type === "registry:block" && terms.every(term => `${item.name} ${item.title} ${item.description}`.toLowerCase().includes(term))).map(({ name, title, description }) => ({ name, title, description }))
    },
    get(name) { const entry = entries.get(name); if (!entry) throw Error("Unknown component. Use list_blocks first."); return entry },
  }
}

export async function loadCatalog() {
  const data = await readFile(new URL("../data/catalog.json", import.meta.url), "utf8")
  if (Buffer.byteLength(data) > 20_000_000) throw Error("MCP catalog exceeds size limit")
  return catalogFromSnapshot(JSON.parse(data))
}
export function filePage(file, offset = 0, limit = 6000) {
  const content = file.content.slice(offset, offset + limit)
  return { path: file.path, sha256: digest(file.content), totalCharacters: file.content.length, offset, content, nextOffset: offset + content.length < file.content.length ? offset + content.length : null }
}
export const fileInfo = file => ({ path: file.path, characters: file.content.length, sha256: digest(file.content) })
