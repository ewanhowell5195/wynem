<script setup>
  import Icon from "../Icon.js"
  import Link from "../Link.vue"
  import Panel from "../ui/Panel.vue"
  import { countItems } from "../../lib/settings.js"

  defineProps({ pages: Array, path: String })
</script>

<template>
  <Panel class="links">
    <Link v-for="page of pages" :key="page.id" class="tile" :to="`${path}/${page.id}`">
      <Icon class="picture" :name="page.icon ?? 'slash'" />
      <span class="about">
        <span class="name">{{ page.name }}</span>
        <span class="description">{{ page.description }}</span>
      </span>
      <span v-if="countItems(page) != null" class="count">{{ countItems(page) }}</span>
      <Icon class="arrow" name="arrow_right" />
    </Link>
  </Panel>
</template>

<style lang="stylus" scoped>
  .links
    overflow: hidden
    margin-bottom: 24px

  .tile
    display: flex
    align-items: center
    gap: 16px
    padding: 14px 20px
    color: var(--color-text-white)
    text-decoration: none
    user-select: none
    transition: background-color .15s

    & + .tile
      border-top: 1px solid var(--color-grey-lighter)

    &:hover
      background-color: var(--color-grey-lighter)

      .arrow
        fill: var(--color-text-white)

  .picture
    flex-shrink: 0
    width: 22px
    height: 22px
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
    font-weight: 700
    color: var(--dc-text-muted)

  .arrow
    flex-shrink: 0
    width: 20px
    height: 20px
    fill: var(--dc-text-faint)
</style>
