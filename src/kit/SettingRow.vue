<script setup>
  defineProps({ label: String, description: String })
</script>

<template>
  <div class="setting-row">
    <div class="text">
      <strong>{{ label }}</strong>
      <p v-if="description">{{ description }}</p>
    </div>
    <slot></slot>
  </div>
</template>

<style lang="stylus" scoped>
  .setting-row
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: var(--ui-space-3) var(--ui-space-5)
    padding: var(--ui-space-4) var(--ui-space-5)

    & + &
      border-top: 1px solid var(--ui-line)

  .text
    flex: 1 1 240px
    min-width: 0

  strong
    font: var(--ui-type-strong)

  p
    margin: 2px 0 0
    font: var(--ui-type-small)
    color: var(--ui-text-muted)
</style>
