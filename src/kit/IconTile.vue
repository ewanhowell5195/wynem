<script setup>
  import Icon from "../components/Icon.js"

  defineProps({ icon: String })
</script>

<template>
  <span class="icon-tile"><Icon :name="icon" /></span>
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
    background-color: var(--ui-blue-tint)

  svg
    width: 20px
    height: 20px
    fill: var(--ui-blue-text)
</style>
