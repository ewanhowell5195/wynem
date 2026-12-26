<script setup>
  import Icon from "../Icon.js"
  import Link from "../Link.vue"
  import { countItems } from "../../lib/settings.js"

  defineProps({ pages: Array, path: String })
</script>

<template>
  <div class="tiles">
    <Link v-for="page of pages" :key="page.id" class="tile" :to="`${path}/${page.id}`">
      <span class="picture"><Icon :name="page.icon ?? 'slash'" /></span>
      <span class="about">
        <span class="name">{{ page.name }}</span>
        <span class="description">{{ page.description }}</span>
      </span>
      <span v-if="countItems(page) != null" class="count">{{ countItems(page) }}</span>
      <Icon class="arrow" name="arrow_right" />
    </Link>
  </div>
</template>

<style lang="stylus" scoped>
  .tiles
    display: grid
    grid-template-columns: minmax(0, 1fr)
    grid-auto-rows: 1fr
    gap: 16px 24px
    margin-bottom: 24px

  .tile
    display: flex
    align-items: center
    gap: 16px
    padding: 16px 20px
    border-radius: 10px
    background-color: var(--color-grey-light)
    box-shadow: var(--box-shadow)
    color: var(--color-text-white)
    text-decoration: none
    user-select: none
    transition: background-color .15s

    &:hover
      background-color: var(--color-grey-lighter)

  .picture
    display: flex
    padding: 10px
    border-radius: 8px
    background-color: var(--color-grey)

    svg
      width: 20px
      height: 20px
      fill: var(--color-blue-light)

  .about
    flex: 1
    min-width: 0
    display: flex
    flex-direction: column
    gap: 2px

  .name
    font-size: 1.1rem
    font-weight: 700

  .description
    color: var(--dc-text-muted)

  .count
    padding: 2px 8px
    border-radius: 10px
    background-color: rgba(0, 0, 0, .3)
    font-size: .85rem
    font-weight: 700

  .arrow
    flex-shrink: 0
    width: 20px
    height: 20px
    fill: var(--dc-text-faint)

  @media only screen and (min-width: 1336px)
    .tiles
      grid-template-columns: repeat(2, minmax(0, 1fr))
</style>
