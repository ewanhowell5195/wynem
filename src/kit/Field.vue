<script setup>
  import { useId } from "vue"

  defineProps({ label: String, help: String, error: String })

  const id = useId()
</script>

<template>
  <div class="field">
    <label v-if="label" :for="id">{{ label }}</label>
    <slot :id="id"></slot>
    <p v-if="error" class="error" role="alert"><slot name="error" :error="error">{{ error }}</slot></p>
    <p v-else-if="help || $slots.help"><slot name="help">{{ help }}</slot></p>
  </div>
</template>

<style lang="stylus" scoped>
  .field
    display: flex
    flex-direction: column
    gap: var(--ui-space-2)
    min-width: 0

  label
    align-self: flex-start
    font: var(--ui-type-small)
    font-weight: 500
    color: var(--ui-text-soft)
    user-select: none

  p
    margin: 0
    font: var(--ui-type-small)
    font-size: 12.5px
    color: var(--ui-text-muted)

  .error
    color: var(--ui-red-text)
</style>
