<script setup>
  import { ref, onMounted } from "vue"
  import FieldList from "./FieldList.vue"
  import Button from "../ui/Button.vue"
  import Modal from "../ui/Modal.vue"
  import ModalButtons from "../ui/ModalButtons.vue"
  import { copy, emptyValues, errorsWithout } from "../../lib/fields.js"

  const props = defineProps({ item: String, fields: Array, values: Object, errors: Object, removable: Boolean })
  const emit = defineEmits(["save", "remove", "close"])

  const form = ref()
  const draft = ref(props.values ? copy(props.values) : emptyValues(props.fields))
  const problems = ref(Object.assign({}, props.errors))

  function change(id, value) {
    draft.value[id] = value
    problems.value = errorsWithout(problems.value, id)
  }

  function save() {
    const missing = props.fields.filter(field => !field.optional && typeof draft.value[field.id] === "string" && !draft.value[field.id].trim())
    problems.value = Object.fromEntries(missing.map(field => [field.id, `\`${field.label}\` is a required field`]))
    if (!missing.length) emit("save", draft.value)
  }

  onMounted(() => form.value.querySelector("input, textarea")?.focus())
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
