<script setup>
  import Icon from "../components/Icon.js"
  import Link from "../components/Link.vue"
  import { pathToCategory } from "../lib/commands.js"
  import { categoryName } from "./names.js"

  defineProps({ title: String, parents: { type: Array, default: () => [] } })
</script>

<template>
  <header class="command-heading">
    <nav aria-label="Breadcrumbs">
      <Link to="/commands">Commands</Link>
      <template v-for="(id, i) in parents" :key="id"><Icon name="arrow_right" /><Link :to="pathToCategory(parents.slice(0, i + 1))">{{ categoryName(id) }}</Link></template>
    </nav>
    <h1 class="ui-headline">{{ title }}</h1>
    <slot></slot>
  </header>
</template>

<style lang="stylus" scoped>
  .command-heading
    margin-bottom: var(--ui-space-6)

  nav
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: var(--ui-space-1)
    margin-bottom: var(--ui-space-2)

  a
    border-radius: var(--ui-radius-small)
    color: var(--ui-text-muted)
    font: var(--ui-type-small)
    font-weight: 500
    text-decoration: none
    user-select: none
    transition: color var(--ui-speed)

    &:hover
      color: var(--ui-text)

    &:focus-visible
      outline: none
      box-shadow: 0 0 0 3px var(--ui-blue-ring)

  svg
    width: 14px
    height: 14px
    fill: var(--ui-text-faint)

  h1
    margin: 0
    overflow-wrap: anywhere

  .command-heading :slotted(.command-text)
    max-width: 680px
    margin-top: var(--ui-space-3)
    color: var(--ui-text-soft)
</style>
