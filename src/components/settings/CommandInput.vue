<script setup>
  import { ref } from "vue"
  import Select from "../ui/Select.vue"
  import { loadCommandOptions } from "../../lib/commands.js"

  defineProps({ placeholder: String, label: String, invalid: Boolean })

  const command = defineModel({ type: String })
  const options = ref([])
  const empty = ref("Loading commands…")

  async function load() {
    try {
      options.value = await loadCommandOptions() ?? []
      empty.value = undefined
    } catch (err) {
      console.error(err)
      empty.value = "The commands couldn't be loaded. Please try again later."
    }
  }

  load()
</script>

<template>
  <Select v-model="command" :options="options" :label="label" :placeholder="placeholder" :invalid="invalid" :empty="empty" />
</template>
