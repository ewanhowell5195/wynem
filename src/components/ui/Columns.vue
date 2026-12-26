<script setup>
  import { computed } from "vue"

  const props = defineProps({ items: Array, halves: Boolean })

  const columns = computed(() => {
    const sides = [{ size: 0, items: [] }, { size: 0, items: [] }]
    for (const [order, item] of props.items.entries()) {
      const side = sides[0].size <= sides[1].size ? sides[0] : sides[1]
      side.items.push({ order, item })
      side.size += item.size
    }
    return sides.map(side => side.items).filter(items => props.halves || items.length)
  })
</script>

<template>
  <div class="columns">
    <div v-for="(column, i) of columns" :key="i" class="column">
      <div v-for="{ order, item } of column" :key="order" class="item" :style="{ order }"><slot :item="item" /></div>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .columns
    display: flex
    align-items: flex-start
    gap: 24px

  .column
    flex: 1
    min-width: 0
    display: flex
    flex-direction: column
    gap: 24px

  .item
    min-width: 0

    &:empty
      display: none

  @media only screen and (max-width: 1335px)
    .columns
      flex-direction: column
      align-items: stretch

    .column
      display: contents
</style>
