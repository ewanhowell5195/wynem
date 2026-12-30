<script setup>
  defineProps({ type: String })
</script>

<template>
  <span class="badge" :class="type"><slot></slot></span>
</template>

<style lang="stylus" scoped>
  .badge
    flex: none
    display: inline-flex
    align-items: center
    justify-content: center
    min-width: 26px
    padding: 2px var(--ui-space-2)
    border-radius: var(--ui-radius-small)
    background-color: unquote("color-mix(in srgb, var(--ui-text) 10%, transparent)")
    color: var(--ui-text-soft)
    font: var(--ui-type-caption)
    white-space: nowrap

  .info
    background-color: var(--ui-blue-tint)
    color: var(--ui-blue-text)

  .success
    background-color: var(--ui-green-tint)
    color: var(--ui-green)

  .warning
    background-color: var(--ui-amber-tint)
    color: var(--ui-amber)

  .danger
    background-color: var(--ui-red-tint)
    color: var(--ui-red-text)
</style>
