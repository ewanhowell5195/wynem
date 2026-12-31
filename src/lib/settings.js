import { ref, reactive, computed, toValue } from "vue"
import { jsonRequest, loadServers, requestData } from "./account.js"
import { same } from "./fields.js"
import { isPicked, uploadImage } from "./images.js"
import { cleanText, textProblem } from "./validate.js"

const FRESH_FOR = 2000

export const pages = ref()

const cache = reactive({})
const loadedAt = new Map()
const loading = new Map()
const saves = new Map()

const listSystems = settings => (settings?.categories ?? []).flatMap(category => [category].concat(category.groups, category.pages)).flatMap(group => group.systems)

export const findListField = page => page.systems.flatMap(system => system.fields).find(field => field.input === "list")

export const countItems = page => findListField(page)?.count ?? page.systems.flatMap(system => system.fields).find(field => field.input === "items")?.value.length

export const findCategory = (sections, id) => sections?.categories.find(category => category.id === id || category.pages.some(page => page.id === id))

async function send(target, options) {
  const before = saves.get(target)
  const body = await requestData(`/settings/${target}`, options)
  if (!body) return
  if (options) saves.set(target, (saves.get(target) ?? 0) + 1)
  else if (saves.get(target) !== before) return body
  for (const field of listSystems(body).flatMap(system => system.fields)) {
    field.value ??= ""
    if (field.input === "channel") field.options ??= body.channels
  }
  cache[target] = { categories: body.categories }
  loadedAt.set(target, Date.now())
  return body
}

function loadTarget(target) {
  if (Date.now() - loadedAt.get(target) < FRESH_FOR) return cache[target]
  if (!loading.has(target)) loading.set(target, send(target).finally(() => loading.delete(target)))
  return loading.get(target)
}

export const expireSettings = target => loadedAt.delete(target)

export function setListCount(target, id, count) {
  const page = findCategory(cache[target], id)?.pages.find(page => page.id === id)
  if (page) findListField(page).count = count
}

async function prepare(field, value) {
  if (field.input === "text" && value) return { value, error: textProblem(cleanText(value, field), field) }
  if (field.input === "image" && isPicked(value)) {
    const result = await uploadImage(value)
    return result && { value: result.id, error: result.error }
  }
  if (field.input !== "wynemAvatar" || !value.image) return { value }
  const result = await uploadImage(value.image)
  return result && { value: Object.assign({}, value, { image: result.id }), error: result.error }
}

export async function loadPages() {
  pages.value ??= (await requestData("/settings/pages"))?.pages
  return pages.value
}

export const findPage = id => pages.value?.find(page => page.id === id)

export function useSections(target) {
  return { sections: computed(() => cache[toValue(target)]), load: () => loadTarget(toValue(target)) }
}

export function useSettings(target) {
  const { sections, load: loadSections } = useSections(target)
  const ready = ref(false)
  const values = ref({})
  const errors = ref({})
  const failed = ref(false)
  const saving = ref(false)

  const fields = computed(() => listSystems(sections.value).flatMap(system => system.fields.map(field => ({ key: `${system.id}.${field.id}`, system, field }))))
  const changes = computed(() => fields.value.filter(({ key, field }) => !same(values.value[key], field.value)))

  async function load() {
    failed.value = false
    ready.value = !!sections.value
    reset()
    const before = Object.assign({}, values.value)
    try {
      if (!await loadSections()) return
      for (const { key, field } of fields.value) if (same(values.value[key], before[key])) values.value[key] = field.value
      ready.value = true
    } catch (err) {
      if (err.status === 404) return loadServers()
      console.error(err)
      failed.value = !ready.value
    }
  }

  async function save() {
    if (saving.value || !changes.value.length) return
    saving.value = true
    failed.value = false
    const before = Object.assign({}, values.value)
    try {
      const prepared = await Promise.all(changes.value.map(async ({ key, system, field }) => ({ key, system: system.id, field: field.id, result: await prepare(field, before[key]) })))
      if (prepared.some(({ result }) => !result)) return
      const problems = Object.fromEntries(prepared.filter(({ result }) => result.error).map(({ key, result }) => [key, { description: result.error }]))
      const ready = prepared.filter(({ result }) => !result.error).map(({ system, field, result }) => ({ system, field, value: result.value }))
      if (ready.length) {
        const result = await send(target, jsonRequest("POST", { changes: ready }))
        if (!result) return
        for (const error of result.errors) problems[`${error.system}.${error.field}`] = error
      }
      for (const { key, field } of fields.value) {
        if (!same(values.value[key], before[key])) delete problems[key]
        else if (!problems[key]) values.value[key] = field.value
      }
      errors.value = problems
    } catch (err) {
      console.error(err)
      failed.value = true
    } finally {
      saving.value = false
    }
  }

  function reset() {
    values.value = Object.fromEntries(fields.value.map(({ key, field }) => [key, field.value]))
    errors.value = {}
    failed.value = false
  }

  function change(key, value) {
    values.value[key] = value
    delete errors.value[key]
  }

  return { ready, values, errors, failed, saving, changes, load, save, reset, change }
}
