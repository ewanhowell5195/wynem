<script setup>
  import { computed } from "vue"
  import ColourPicker from "../discord/ColourPicker.vue"

  defineProps({ default: String, invalid: Boolean })

  const value = defineModel({ type: String })

  const colour = computed({
    get: () => value.value ? value.value.slice(1) : null,
    set: hex => value.value = hex ? `#${hex}` : ""
  })
</script>

<template>
  <ColourPicker v-model="colour" :default="$props.default?.slice(1)" class="colour" :class="{ invalid }" />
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

    :deep(.colour-popout)
      top: calc(100% + 8px)
      bottom: auto

    :deep(.placeholder)
      color: var(--dc-text-faint)
</style>
