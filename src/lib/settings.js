import { ref, reactive, computed, toValue } from "vue"
import { loadServers, requestData } from "./account.js"

const cache = reactive({})
const loading = new Map()

async function send(target, options) {
  const body = await requestData(`/settings/${target}`, options)
  if (!body) return
  for (const field of body.categories.flatMap(category => category.systems).flatMap(system => system.fields)) field.value ??= ""
  cache[target] = body.categories
  return body
}

function loadCategories(target) {
  if (!loading.has(target)) loading.set(target, send(target).finally(() => loading.delete(target)))
  return loading.get(target)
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
  const changes = computed(() => fields.value.filter(({ key, field }) => values.value[key] !== field.value))

  async function load() {
    failed.value = false
    try {
      if (!await loadCategories()) return
      reset()
      ready.value = true
    } catch (err) {
      if (err.status === 404) return loadServers()
      console.error(err)
      failed.value = true
    }
  }

  async function save() {
    if (saving.value || !changes.value.length) return
    saving.value = true
    failed.value = false
    const before = Object.assign({}, values.value)
    const body = JSON.stringify({ changes: changes.value.map(({ key, system, field }) => ({ system: system.id, field: field.id, value: values.value[key] })) })
    try {
      const result = await send(target, { method: "POST", headers: { "Content-Type": "application/json" }, body })
      if (!result) return
      const problems = Object.fromEntries(result.errors.map(error => [`${error.system}.${error.field}`, error]))
      for (const { key, field } of fields.value) {
        if (values.value[key] !== before[key]) delete problems[key]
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
