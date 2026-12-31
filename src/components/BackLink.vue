<script setup>
  import Icon from "./Icon.js"
  import Link from "./Link.vue"

  defineProps({ to: String })
</script>

<template>
  <Link class="back-link" :to="to"><Icon name="arrow_left" /><slot></slot></Link>
</template>

<style lang="stylus" scoped>
  @import "../kit/links.styl"

  .back-link.back-link
    display: inline-flex
    align-items: center
    gap: 6px
    muted-link()

  svg
    width: 16px
    height: 16px
    fill: currentColor
</style>
