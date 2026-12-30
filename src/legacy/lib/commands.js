import { fetchJSON } from "./utils.js"

export const loadCommands = () => fetchJSON("commands")

const matches = {
  prefix: (command, id, entry) => id === entry,
  slash: (command, id, entry) => command.slash === entry.join(" "),
  context: (command, id, entry) => command.context?.name.toLowerCase().replaceAll(" ", "-") === entry[1]
}

export const findCommand = (data, type, entry) => Object.keys(data.commands).find(id => matches[type](data.commands[id], id, entry))

export function findCategory(categories, name, path = []) {
  for (const [key, category] of Object.entries(categories ?? {})) {
    if (key === name) return path.concat(key)
    const found = findCategory(category.categories, name, path.concat(key))
    if (found) return found
  }
}
