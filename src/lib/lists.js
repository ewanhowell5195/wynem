import { reactive, computed } from "vue"
import { jsonRequest, requestData } from "./account.js"
import { expireSettings, setListCount } from "./settings.js"

const cache = reactive({})

const entryPath = name => `/${encodeURIComponent(name)}`

export const newPath = (path, { types }) => types.length === 1 ? `${path}/new/${types[0].id}` : `${path}/new`

export const matchesSearch = (entry, query) => [entry.title, entry.subtitle, entry.summary, entry.group].some(text => text?.toLowerCase().includes(query))

export const groupEntries = entries => Array.from(Map.groupBy(entries, entry => entry.group), ([name, entries]) => ({ name, entries }))

export function useList(target, page) {
  const list = `/${target}/${page}`
  const path = `/settings${list}`
  const importPath = `/settings/import${list}`

  async function send(url, method, body) {
    const result = await requestData(url, method && jsonRequest(method, body)).catch(err => {
      expireSettings(target)
      throw err
    })
    if (!result) return
    const { entry, errors, sources, source, ...details } = result
    cache[list] = details
    setListCount(target, page, details.entries.length)
    return { entry, errors, sources, source }
  }

  return {
    details: computed(() => cache[list]),
    load: name => send(path + (name ? entryPath(name) : "")),
    loadSources: () => send(importPath),
    loadUser: id => send(importPath + entryPath(id)),
    loadFrom: ({ source, name }) => send((source === target ? path : importPath + entryPath(source)) + entryPath(name)),
    create: (type, state, from) => send(path, "POST", Object.assign({ type, from }, state)),
    update: (name, state) => send(path + entryPath(name), "PUT", state),
    remove: name => send(path + entryPath(name), "DELETE")
  }
}
