<script setup>
  import TextInput from "../kit/TextInput.vue"
  import { pathToCommand } from "../lib/commands.js"
  import { router } from "../router.js"
  import { searchCommands } from "./search.js"

  const search = defineModel()

  function openFirst() {
    const [first] = searchCommands(search.value)
    if (first) router.push(pathToCommand(first.id))
  }
</script>

<template>
  <form role="search" @submit.prevent="openFirst"><TextInput v-model="search" icon="search" clearable placeholder="Search commands" aria-label="Search commands" /></form>
</template>
