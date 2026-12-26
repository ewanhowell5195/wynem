import { ref, reactive, computed, toValue } from "vue"
import { loadServers, requestData } from "./account.js"
import { same } from "./fields.js"
import { isPicked, uploadImage } from "./images.js"
import { cleanText, textProblem } from "./validate.js"

const cache = reactive({})
const loading = new Map()
const saves = new Map()

const listFields = categories => categories.flatMap(category => category.systems).flatMap(system => system.fields)

export const isListPage = system => system.fields.some(field => field.input === "list")

export function pageField(system) {
  const [field] = system.fields
  if (isListPage(system)) return field
  const [count, limit] = field.input === "items" ? [field.value.length, field.max] : [system.fields.filter(field => field.value).length, system.fields.length]
  return { input: "list", page: system.page, count, limit }
}

async function send(target, options) {
  const before = saves.get(target)
  const body = await requestData(`/settings/${target}`, options)
  if (!body) return
  if (options) saves.set(target, (saves.get(target) ?? 0) + 1)
  else if (saves.get(target) !== before) return body
  for (const field of listFields(body.categories)) {
    field.value ??= ""
    if (field.input === "channel") field.options = body.channels
  }
  cache[target] = body.categories
  return body
}

function loadCategories(target) {
  if (!loading.has(target)) loading.set(target, send(target).finally(() => loading.delete(target)))
  return loading.get(target)
}

export function setListCount(target, page, count) {
  const field = listFields(cache[target] ?? []).find(field => field.page === page)
  if (field) field.count = count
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

export function useCategories(target) {
  return { categories: computed(() => cache[toValue(target)]), load: () => loadCategories(toValue(target)) }
}

export function useSettings(target) {
  const { categories, load: loadCategories } = useCategories(target)
  const ready = ref(false)
  const values = ref({})
  const errors = ref({})
  const failed = ref(false)
  const saving = ref(false)

  const fields = computed(() => (categories.value ?? []).flatMap(category => category.systems).flatMap(system => system.fields.map(field => ({ key: `${system.id}.${field.id}`, system, field }))))
  const changes = computed(() => fields.value.filter(({ key, field }) => !same(values.value[key], field.value)))

  async function load() {
    failed.value = false
    ready.value = !!categories.value
    reset()
    const before = Object.assign({}, values.value)
    try {
      if (!await loadCategories()) return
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
        const result = await send(target, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ changes: ready }) })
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

  return { categories, ready, values, errors, failed, saving, changes, load, save, reset, change }
}
