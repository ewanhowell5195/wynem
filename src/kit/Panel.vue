<script setup>
  defineProps({ padded: Boolean })
</script>

<template>
  <div class="panel ui-level-2" :class="{ padded }"><slot></slot></div>
</template>

<style lang="stylus" scoped>
  .panel
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-surface)

  .padded
    padding: var(--ui-space-5)
</style>
