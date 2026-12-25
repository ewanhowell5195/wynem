<script setup>
  import Icon from "../Icon.js"
  import Link from "../Link.vue"

  defineProps({ icon: String, label: String, to: String, danger: Boolean })
</script>

<template>
  <component :is="to ? Link : 'button'" class="icon-button" :class="{ danger }" v-bind="to ? { to } : { type: 'button' }" :title="label" :aria-label="label"><Icon :name="icon" /></component>
</template>

<style lang="stylus" scoped>
  .icon-button
    display: flex
    flex-shrink: 0
    padding: 8px
    border: none
    border-radius: 8px
    background: none
    cursor: pointer
    user-select: none
    transition: background-color .15s

    &:hover
      background-color: var(--color-secondary)

  .danger:hover
    background-color: var(--dc-red)

  svg
    width: 20px
    height: 20px
    fill: var(--dc-text-soft)

  .icon-button:hover svg
    fill: var(--color-text-white)
</style>
