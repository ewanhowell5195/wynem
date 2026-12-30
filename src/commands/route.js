import { data, findPage, loadCommands } from "../lib/commands.js"
import { pageTitle } from "./names.js"

export async function findRoute(to) {
  if (!data.value && !await loadCommands()) return
  const page = findPage(to.params.path)
  if (page.type) return { title: pageTitle(page) }
  return page.redirect ? page : { missing: true }
}
