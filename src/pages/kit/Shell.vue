<script setup>
  import Icon from "../../components/Icon.js"
  import Link from "../../components/Link.vue"
  import { useDevFonts } from "./fonts.js"

  const pages = [["/kit", "Kit"], ["/kit/discord", "Discord"]]

  useDevFonts()
</script>

<template>
  <header>
    <Icon name="wynem" />
    <strong>Wynem UI kit</strong>
    <nav class="pages">
      <Link v-for="[to, label] in pages" :key="to" :to="to" :class="{ on: $route.path === to }">{{ label }}</Link>
    </nav>
    <nav><slot name="nav"></slot></nav>
  </header>
  <slot></slot>
</template>

<style lang="stylus" scoped>
  header
    position: sticky
    top: 0
    z-index: 30
    display: flex
    align-items: center
    gap: var(--ui-space-3)
    height: 56px
    padding: 0 var(--ui-space-7)
    border-bottom: 1px solid var(--ui-line)
    background-color: var(--ui-grey-1)

    svg
      flex: none
      width: 28px
      height: 28px

    strong
      font: var(--ui-type-subheading)
      white-space: nowrap

  nav
    display: flex
    gap: var(--ui-space-1)
    overflow-x: auto
    scrollbar-width: none

    a, :slotted(a)
      padding: var(--ui-space-2) var(--ui-space-3)
      border-radius: var(--ui-radius)
      color: var(--ui-text-muted)
      font-weight: 500
      text-decoration: none
      white-space: nowrap
      user-select: none

      &:hover
        background-color: var(--ui-field)
        color: var(--ui-text)

  .pages
    flex: none
    margin-left: var(--ui-space-3)
    padding-right: var(--ui-space-3)
    border-right: 1px solid var(--ui-line-strong)

    .on
      background-color: var(--ui-field)
      color: var(--ui-text)

  @media (max-width: 600px)
    header
      padding: 0 var(--ui-space-4)

      strong
        display: none

    .pages
      margin-left: 0
</style>
