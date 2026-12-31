<script setup>
  import ContentBlocks from "../../components/ContentBlocks.vue"

  defineProps({ block: Object })
</script>

<template>
  <div class="columns" :style="{ '--columns': block.items.length }">
    <div v-for="item in block.items" :key="item.name" class="column">
      <h3 class="ui-heading">{{ item.name }}</h3>
      <ContentBlocks class="text" :blocks="item.text" />
      <ContentBlocks class="content" :blocks="item.content" />
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .columns
    display: grid
    grid-template-columns: repeat(var(--columns), minmax(0, 1fr))
    column-gap: var(--ui-space-10)

  .column
    display: grid
    grid-row: span 3
    grid-template-rows: subgrid
    grid-template-columns: minmax(0, 1fr)

  .content
    container-type: inline-size

  h3
    margin: 0

  .text :deep(p)
    margin: var(--ui-space-2) 0 0
    color: var(--ui-text-soft)
    font: var(--ui-type-large)
    text-wrap: pretty

  @media (max-width: 1150px)
    .columns
      column-gap: var(--ui-space-6)

  @media (max-width: 900px)
    .columns
      grid-template-columns: minmax(0, 1fr)
      row-gap: var(--ui-space-8)

    .column
      display: block
      grid-row: auto
</style>
