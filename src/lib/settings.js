import { ref, computed } from "vue"
import { account, request, loadAccount } from "./account.js"

export function useSettings(target) {
  const categories = ref()
  const values = ref({})
  const errors = ref({})
  const failed = ref(false)
  const saving = ref(false)

  const fields = computed(() => (categories.value ?? []).flatMap(category => category.systems).flatMap(system => system.fields.map(field => ({ key: `${system.id}.${field.id}`, system, field }))))
  const changes = computed(() => fields.value.filter(({ key, field }) => values.value[key] !== field.value))

  async function send(options) {
    try {
      const body = await request(`/settings/${target}`, options).then(r => r.json())
      for (const field of body.categories.flatMap(category => category.systems).flatMap(system => system.fields)) field.value ??= ""
      return body
    } catch (err) {
      if (err.status !== 401) throw err
      await loadAccount()
      if (!account.value.user) return
      throw err
    }
  }

  async function load() {
    failed.value = false
    try {
      const body = await send()
      if (!body) return
      categories.value = body.categories
      reset()
    } catch (err) {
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
      const result = await send({ method: "POST", headers: { "Content-Type": "application/json" }, body })
      if (!result) return
      const problems = Object.fromEntries(result.errors.map(error => [`${error.system}.${error.field}`, error]))
      categories.value = result.categories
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

  return { categories, values, errors, failed, saving, changes, load, save, reset, change }
}
