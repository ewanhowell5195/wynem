<script setup>
  defineProps({ message: { type: String, default: "You have unsaved changes" } })
</script>

<template>
  <div class="save-bar ui-level-3">
    <span>{{ message }}</span>
    <div class="actions"><slot></slot></div>
  </div>
</template>

<style lang="stylus" scoped>
  .save-bar
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: var(--ui-space-3)
    padding: var(--ui-space-3) var(--ui-space-3) var(--ui-space-3) var(--ui-space-4)
    border: 1px solid var(--ui-line-strong)
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-surface)
    box-shadow: var(--ui-shadow-raised)

  span
    flex: 1 1 auto
    font: var(--ui-type-body)
    font-weight: 500

  .actions
    display: flex
    gap: var(--ui-space-2)
</style>
