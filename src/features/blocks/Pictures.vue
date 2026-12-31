<script setup>
  import { computed } from "vue"
  import Link from "../../components/Link.vue"

  const props = defineProps({ block: Object })

  const columns = computed(() => props.block.items.length % 4 ? 3 : 4)
</script>

<template>
  <div class="pictures" :class="{ square: block.square, contain: block.contain }" :style="{ '--columns': columns }">
    <component :is="item.to ? Link : 'div'" v-for="item in block.items" :key="item.name" class="picture ui-level-2" :class="{ link: item.to }" :to="item.to">
      <img :src="item.image" alt="" loading="lazy">
      <span>{{ item.name }}</span>
    </component>
  </div>
</template>

<style lang="stylus" scoped>
  @import "../../kit/links.styl"

  .pictures
    display: grid
    grid-template-columns: repeat(var(--columns), minmax(0, 1fr))
    gap: var(--ui-space-4)

  .picture
    display: block
    overflow: hidden
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-surface)

  .link
    card-link()

  img
    display: block
    width: 100%
    aspect-ratio: 3 / 2
    object-fit: cover

  .square img
    aspect-ratio: 1

  .contain img
    box-sizing: border-box
    padding: var(--ui-space-4) var(--ui-space-4) 0
    object-fit: contain

  span
    display: block
    padding: var(--ui-space-3) var(--ui-space-4)
    font: var(--ui-type-strong)

  @media (max-width: 767px)
    .pictures
      grid-template-columns: repeat(2, minmax(0, 1fr))
      gap: var(--ui-space-3)

    span
      padding: var(--ui-space-3)
</style>
