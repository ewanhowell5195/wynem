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

export function findCommand(name) {
  const { commands } = data.value
  if (Object.hasOwn(commands, name)) return name
  return Object.keys(commands).find(id => commands[id].aliases?.includes(name))
}

const findBy = test => Object.entries(data.value.commands).find(([, command]) => test(command))?.[0]

function sharedCategory(commands) {
  const shared = []
  for (const [i, name] of commands[0].category.entries()) {
    if (commands.some(command => command.category[i] !== name)) break
    shared.push(name)
  }
  return shared
}

function findOldPage([type, ...parts]) {
  if (type === "slash") {
    const name = parts.join(" ")
    const id = findBy(command => command.slash === name)
    if (id) return pathToCommand(id)
    const group = Object.values(data.value.commands).filter(command => command.slash?.startsWith(`${name} `))
    if (name && group.length) return pathToCategory(sharedCategory(group))
  } else if (type === "context") {
    const id = parts[1] && findBy(command => command.context?.name.toLowerCase().replaceAll(" ", "-") === parts[1])
    return id ? pathToCommand(id) : "/commands/context"
  } else if (type === "prefix") {
    if (findCategory(parts)) return pathToCategory(parts)
    const id = findCommand(parts.at(-1))
    if (id) return pathToCommand(id)
  }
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
  return { redirect: findOldPage(parts) }
}

export function listCommands(category) {
  return category.commands.concat(Object.values(category.categories ?? {}).flatMap(listCommands))
}
