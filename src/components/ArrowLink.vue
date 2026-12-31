<script setup>
  import Icon from "./Icon.js"
  import Link from "./Link.vue"

  defineProps({ to: String })
</script>

<template>
  <Link class="arrow-link" :to="to"><slot></slot><Icon name="arrow_right" /></Link>
</template>

<style lang="stylus" scoped>
  .arrow-link
    display: inline-flex
    align-items: center
    gap: var(--ui-space-1)
    flex: none
    color: var(--ui-blue-text)
    font: var(--ui-type-strong)
    text-decoration: none
    user-select: none

    &:hover
      text-decoration: underline

  svg
    width: 16px
    height: 16px
    fill: currentColor
</style>
