<script setup>
  import LinkRow from "../../kit/LinkRow.vue"

  defineProps({ types: Array, path: String })
</script>

<template>
  <div class="types"><LinkRow v-for="type in types" :key="type.id" card :to="`${path}/${type.id}`" :icon="type.icon" :title="type.name" :description="type.description" /></div>
</template>

<style lang="stylus" scoped>
  .types
    display: grid
    grid-template-columns: repeat(auto-fill, minmax(unquote("min(100%, 280px)"), 1fr))
    gap: var(--ui-space-3)
</style>
