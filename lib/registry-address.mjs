export function registryBaseUrl(value = "http://127.0.0.1:4173") {
  const url = new URL(value)
  if (url.username || url.password || url.search || url.hash) throw new Error("Registry URL must not contain credentials, query or hash")
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)
  if (url.protocol !== "https:" && !(url.protocol === "http:" && local)) throw new Error("Use HTTPS for a non-local registry URL")
  return url.toString().replace(/\/$/, "")
}
export function addressRegistryItem(item, base) {
  return { ...item, registryDependencies: item.registryDependencies?.map(dependency =>
    dependency.startsWith("http://127.0.0.1:4173/r/") ? base + "/r/" + dependency.slice("http://127.0.0.1:4173/r/".length) : dependency
  ) }
}
