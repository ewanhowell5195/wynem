<script setup>
  defineProps({ plain: Boolean })
</script>

<template>
  <div class="empty" :class="{ plain, 'ui-level-2': !plain }"><slot></slot></div>
</template>

<style lang="stylus" scoped>
  .empty
    padding: var(--ui-space-8) var(--ui-space-5)
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-surface)
    color: var(--ui-text-muted)
    text-align: center

  .plain
    background: none
</style>
