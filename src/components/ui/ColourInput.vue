<script setup>
  import { computed } from "vue"
  import ColourPicker from "../discord/ColourPicker.vue"

  defineProps({ invalid: Boolean })

  const value = defineModel({ type: String })

  const colour = computed({
    get: () => value.value ? value.value.slice(1) : null,
    set: hex => value.value = hex ? `#${hex}` : ""
  })
</script>

<template>
  <ColourPicker v-model="colour" class="colour" :class="{ invalid }" />
</template>

<style lang="stylus" scoped>
  .colour
    max-width: none
    margin: 0

    :deep(.colour-field)
      height: 44px
      border: 2px solid var(--color-grey-lighter)
      background-color: var(--color-grey)
      font-size: 1rem
      font-weight: 400

      &:hover
        border-color: var(--color-secondary)

      &.active
        border-color: var(--color-blue)

    &.invalid :deep(.colour-field)
      border-color: var(--dc-required)

    :deep(.placeholder)
      color: var(--dc-text-faint)
</style>
