<script setup>
  import Select from "../../kit/Select.vue"
  import { useChoices } from "../../lib/choices.js"

  const command = defineModel({ type: String })

  const { choices, empty } = useChoices("commands")
</script>

<template>
  <Select v-model="command" :options="choices" searchable :empty="empty" />
</template>
