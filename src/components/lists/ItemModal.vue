<script setup>
  import { ref, onMounted } from "vue"
  import FieldList from "./FieldList.vue"
  import Button from "../ui/Button.vue"
  import Modal from "../ui/Modal.vue"
  import ModalButtons from "../ui/ModalButtons.vue"
  import { copy, emptyValues, errorsWithout } from "../../lib/fields.js"
  import { cleanText, textProblem } from "../../lib/validate.js"

  const props = defineProps({ item: String, fields: Array, values: Object, others: { type: Array, default: () => [] }, errors: Object, removable: Boolean })
  const emit = defineEmits(["save", "remove", "close"])

  const form = ref()
  const draft = ref(props.values ? copy(props.values) : emptyValues(props.fields))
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
    if (!Object.keys(problems.value).length) emit("save", draft.value)
  }

  onMounted(() => form.value.querySelector("input, textarea, .select button, .emoji-input button")?.focus())
</script>

<template>
  <Modal :title="`${values ? 'Edit' : 'Add'} ${item}`" @close="emit('close')">
    <form ref="form" @submit.prevent="save">
      <FieldList :fields="fields" :values="draft" :errors="problems" @change="change" />
      <ModalButtons>
        <Button v-if="removable" danger class="left" @click="emit('remove')">Remove</Button>
        <Button secondary @click="emit('close')">Cancel</Button>
        <Button submit>{{ values ? "Done" : "Add" }}</Button>
      </ModalButtons>
    </form>
  </Modal>
</template>
