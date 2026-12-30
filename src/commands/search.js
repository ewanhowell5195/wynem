import { data } from "../lib/commands.js"
import { categoryName } from "./names.js"

const compact = text => text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")

let index
let indexed

function buildIndex() {
  if (indexed === data.value) return index
  indexed = data.value
  index = Object.entries(indexed.commands).map(([id, command]) => ({
    id,
    aliases: command.aliases ?? [],
    names: [command.slash, command.context?.name].filter(Boolean).map(compact),
    words: [id, command.slash, command.context?.name, command.aliases, command.category.map(categoryName), command.description].flat().filter(Boolean).join(" ").toLowerCase()
  }))
  return index
}

function rank({ id, aliases, names, words }, query, terms) {
  if (query) {
    if (id === query) return { score: 0 }
    const exact = aliases.find(alias => compact(alias) === query)
    if (exact) return { score: 1, alias: exact }
    if (names.includes(query)) return { score: 1 }
    if (id.startsWith(query)) return { score: 2 }
    if (id.includes(query)) return { score: 3 }
    const alias = aliases.find(alias => compact(alias).startsWith(query)) ?? aliases.find(alias => compact(alias).includes(query))
    if (alias) return { score: 4, alias }
    if (names.some(name => name.includes(query))) return { score: 5 }
  }
  if (terms.every(term => words.includes(term))) return { score: 6 }
}

export function searchCommands(text) {
  const cleaned = text.trim().toLowerCase().replace(/^(e!|\/)/, "").trim()
  const query = compact(cleaned)
  const terms = cleaned.split(/\s+/).filter(Boolean)
  if (!terms.length) return []
  return buildIndex().map(entry => ({ id: entry.id, match: rank(entry, query, terms) })).filter(({ match }) => match).sort((a, b) => a.match.score - b.match.score || a.id.localeCompare(b.id)).map(({ id, match }) => ({ id, alias: match.alias }))
}
