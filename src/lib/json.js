const cache = {}

export async function fetchJSON(name) {
  if (!(name in cache)) try {
    cache[name] = await fetch(`/assets/json/${name}.json`).then(e => e.json())
  } catch {
    return false
  }
  return cache[name]
}
