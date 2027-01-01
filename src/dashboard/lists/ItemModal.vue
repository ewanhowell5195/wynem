<script setup>
  import { ref, nextTick, onMounted } from "vue"
  import Button from "../../kit/Button.vue"
  import Modal from "../../kit/Modal.vue"
  import { copy, emptyValues, errorsWithout } from "../../lib/fields.js"
  import { cleanText, textProblem } from "../../lib/validate.js"
  import FieldList from "./FieldList.vue"

  const props = defineProps({ item: String, fields: Array, values: Object, others: { type: Array, default: () => [] }, errors: Object })
  const emit = defineEmits(["save", "remove", "close"])

  const exists = !!props.values

  const form = ref()
  const open = ref(true)
  const draft = ref(exists ? copy(props.values) : emptyValues(props.fields))
  const problems = ref(Object.assign({}, props.errors))

  function change(id, value) {
    draft.value[id] = value
    problems.value = errorsWithout(problems.value, id)
  }

  function findProblem(field) {
    const value = draft.value[field.id]
    if (typeof value !== "string") return
    const text = cleanText(value, field)
    if (!text) return field.optional ? undefined : `\`${field.label}\` is a required field`
    if (field.distinct && props.others.some(item => item[field.id].toLowerCase() === text.toLowerCase())) return `${["channel", "role", "emoji"].includes(field.input) ? `This ${field.input}` : `\`${text}\``} is already on the list`
    return field.input === "text" ? textProblem(text, field) : undefined
  }

  function save() {
    problems.value = Object.fromEntries(props.fields.map(field => [field.id, findProblem(field)]).filter(([, problem]) => problem))
    if (Object.keys(problems.value).length) return
    emit("save", draft.value)
    open.value = false
  }

  function remove() {
    emit("remove")
    open.value = false
  }

  onMounted(async () => {
    await nextTick()
    form.value.querySelector("input, textarea, .control")?.focus()
  })
</script>

<template>
  <Modal v-model="open" wide :title="`${exists ? 'Edit' : 'Add'} ${item}`" @closed="emit('close')">
    <form id="item-form" ref="form" @submit.prevent.stop="save"><FieldList :fields="fields" :values="draft" :errors="problems" @change="change" /></form>
    <template #actions>
      <Button v-if="exists" class="remove" secondary danger @click="remove">Remove</Button>
      <Button secondary @click="open = false">Cancel</Button>
      <Button submit form="item-form">{{ exists ? "Done" : "Add" }}</Button>
    </template>
  </Modal>
</template>

<style lang="stylus" scoped>
  form :deep(.setting-row.setting-row)
    padding: var(--ui-space-3) 0 0
    border: none
    color: var(--ui-text)

  .remove
    margin-right: auto
</style>
