<script setup>
  defineProps({ label: String, description: String, field: Boolean, stacked: Boolean })
</script>

<template>
  <div class="setting-row" :class="{ field, stacked }">
    <div v-if="label || description || $slots.about" class="text">
      <strong v-if="label">{{ label }}</strong>
      <p v-if="description">{{ description }}</p>
      <slot name="about"></slot>
    </div>
    <div v-if="field" class="input"><slot></slot></div>
    <slot v-else></slot>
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

  .field
    display: grid
    grid-template-columns: repeat(2, minmax(0, 1fr))
    align-items: start
    gap: var(--ui-space-3) var(--ui-space-7)

    &:not(.stacked) .text:has(> strong:only-child)
      padding-top: 10px

    &.stacked
      grid-template-columns: minmax(0, 1fr)

  .text
    flex: 1 1 240px
    min-width: 0

  .input
    min-width: 0

  strong
    display: block
    font: var(--ui-type-strong)

  p
    margin: 2px 0 0
    font: var(--ui-type-small)
    color: var(--ui-text-muted)

  @container (max-width: 600px)
    .field
      grid-template-columns: minmax(0, 1fr)

      &:not(.stacked) .text:has(> strong:only-child)
        padding-top: 0
</style>
