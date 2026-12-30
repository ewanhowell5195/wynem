<script setup>
  import { computed } from "vue"
  import Empty from "../kit/Empty.vue"
  import CommandList from "./CommandList.vue"
  import { searchCommands } from "./search.js"

  const props = defineProps({ query: String })

  const limit = 50

  const results = computed(() => searchCommands(props.query))
  const summary = computed(() => `${results.value.length} ${results.value.length === 1 ? "command" : "commands"} found${results.value.length > limit ? `, showing the first ${limit}` : ""}`)
</script>

<template>
  <div class="search-results">
    <p class="ui-small" role="status">{{ summary }}</p>
    <CommandList v-if="results.length" :items="results.slice(0, limit)" />
    <Empty v-else>Nothing matches "{{ query.trim() }}". Try a different word.</Empty>
  </div>
</template>

<style lang="stylus" scoped>
  p
    margin: 0 0 var(--ui-space-3)
</style>
