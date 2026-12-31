<script setup>
  import Icon from "../components/Icon.js"

  defineProps({ icon: String, colour: { type: String, default: "blue" } })
</script>

<template>
  <span class="icon-tile" :style="{ '--tile': `var(--ui-${colour}-tint)`, '--tile-icon': `var(--ui-${colour}-text)` }"><Icon :name="icon" /></span>
</template>

<style lang="stylus" scoped>
  .icon-tile
    flex: none
    display: flex
    align-items: center
    justify-content: center
    width: 36px
    height: 36px
    border-radius: var(--ui-radius)
    background-color: var(--tile)

  svg
    width: 20px
    height: 20px
    fill: var(--tile-icon)
</style>
