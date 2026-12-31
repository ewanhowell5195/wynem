<script setup>
  import Icon from "./Icon.js"
  import Link from "./Link.vue"

  defineProps({ to: String })
</script>

<template>
  <Link class="back-link" :to="to"><Icon name="arrow_left" /><slot></slot></Link>
</template>

<style lang="stylus" scoped>
  .back-link.back-link
    display: inline-flex
    align-items: center
    gap: 6px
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
    width: 16px
    height: 16px
    fill: currentColor
</style>
