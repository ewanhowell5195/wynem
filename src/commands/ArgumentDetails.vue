<script setup>
  import CommandText from "./CommandText.vue"

  defineProps({ details: Array })
</script>

<template>
  <dl>
    <div v-for="[label, value] in details" :key="label">
      <dt>{{ label }}</dt>
      <dd><CommandText :text="value" /></dd>
    </div>
  </dl>
</template>

<style lang="stylus" scoped>
  dl
    display: grid
    grid-template-columns: fit-content(45%) minmax(0, 1fr)
    gap: var(--ui-space-1) var(--ui-space-4)
    margin: 0
    font: var(--ui-type-small)

  div
    display: grid
    grid-template-columns: subgrid
    grid-column: 1 / -1

  dt
    color: var(--ui-text-faint)

  dd
    margin: 0
    color: var(--ui-text-soft)

  .command-text :deep(p:has(.ui-code))
    line-height: inherit

  .command-text :deep(.ui-code)
    display: inline-block
    margin-bottom: 2px
</style>
