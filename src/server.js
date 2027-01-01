import { createSSRApp } from "vue"
import { renderToString } from "vue/server-renderer"
import { data, parseCommands } from "./lib/commands.js"
import { router } from "./router.js"
import App from "./App.vue"

export const setCommands = text => data.value = parseCommands(text)

export async function render(path) {
  await router.push(path)
  const context = {}
  const html = await renderToString(createSSRApp(App).use(router), context)
  return { html, modules: Array.from(context.modules) }
}
