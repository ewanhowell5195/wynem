<script setup>
  import Select from "../ui/Select.vue"
  import { useChoices } from "../../lib/choices.js"

  defineProps({ placeholder: String, label: String, invalid: Boolean })

  const command = defineModel({ type: String })
  const { choices, empty } = useChoices("commands")
</script>

<template>
  <Select v-model="command" :options="choices" :label="label" :placeholder="placeholder" :invalid="invalid" :empty="empty" />
</template>
