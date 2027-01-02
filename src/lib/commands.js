import { shallowRef } from "vue"
import { fillBotName } from "./botName.js"

export const data = shallowRef()

export const parseCommands = text => JSON.parse(fillBotName(text))

export async function loadCommands() {
  try {
    data.value = parseCommands(await fetch("/assets/json/commands.json").then(e => e.text()))
  } catch {
    return false
  }
  return data.value
}

export const pathToCommand = id => `/commands/${id}`

export const pathToCategory = path => `/commands/${path.join("/")}`

export const findCategory = path => path.reduce((category, name) => Object.hasOwn(category?.categories ?? {}, name) ? category.categories[name] : undefined, data.value)

function findCommand(name) {
  const { commands } = data.value
  if (Object.hasOwn(commands, name)) return name
  return Object.keys(commands).find(id => commands[id].aliases?.includes(name))
}

export function findPage(path = "") {
  const parts = path.toLowerCase().split("/").filter(Boolean)
  if (!parts.length) return { type: "home" }
  if (parts[0] === "context" && parts.length === 1) return { type: "context" }
  if (findCategory(parts)) return { type: "category", path: parts }
  if (parts.length === 1) {
    const id = findCommand(parts[0])
    if (id) return id === parts[0] ? { type: "command", id } : { redirect: pathToCommand(id) }
  }
  return { missing: true }
}

export function listCommands(category) {
  return category.commands.concat(Object.values(category.categories ?? {}).flatMap(listCommands))
}
