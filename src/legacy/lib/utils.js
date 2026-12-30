export { gtag, analytics, inviteBot } from "../../lib/visits.js"

const jsonCache = {}
export async function fetchJSON(name) {
  if (!(name in jsonCache)) try {
    jsonCache[name] = await fetch(`/assets/json/${name}.json`).then(e => e.json())
  } catch {
    return false
  }
  return jsonCache[name]
}
