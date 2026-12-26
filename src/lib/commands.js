import { requestData } from "./account.js"
import { fetchJSON } from "./utils.js"

export let commands

export async function loadCommands() {
  commands = await fetchJSON("commands")
  return commands
}

let options

export function loadCommandOptions() {
  options ??= requestData("/settings/commands").then(body => body?.commands).catch(err => {
    options = null
    throw err
  })
  return options
}

export function findCommand(tree, name, path = []) {
  if (tree.commands?.[name]) return path.concat(name)
  for (const [key, category] of Object.entries(tree.categories ?? {})) {
    const found = findCommand(category, name, path.concat(key))
    if (found) return found
  }
}

export function findCategory(tree, name, path = []) {
  for (const [key, category] of Object.entries(tree.categories ?? {})) {
    if (key === name) return path.concat(key)
    const found = findCategory(category, name, path.concat(key))
    if (found) return found
  }
}
