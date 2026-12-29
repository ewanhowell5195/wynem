<script setup>
  import { ref, computed } from "vue"
  import ColourPicker from "../discord/ColourPicker.vue"

  defineProps({ default: String, invalid: Boolean })

  const value = defineModel({ type: String })
  const picker = ref()

  const colour = computed({
    get: () => value.value ? value.value.slice(1) : null,
    set: hex => value.value = hex ? `#${hex}` : ""
  })

  defineExpose({ open: () => picker.value.toggle() })
</script>

<template>
  <ColourPicker v-model="colour" ref="picker" :default="$props.default?.slice(1)" icon="drop" class="colour" :class="{ invalid }" />
</template>

<style lang="stylus" scoped>
  .colour
    width: 100%
    margin: 0

    :deep(.colour-field)
      height: 44px
      padding: 8px 12px
      border: 2px solid var(--color-grey-lighter)
      background-color: var(--color-grey)
      font-size: 1rem
      font-weight: 400

      &:hover
        border-color: var(--color-secondary)

      &.active
        border-color: var(--color-blue)
        outline: none

    :deep(.colour-field > svg)
      width: 18px
      height: 18px

    :deep(.colour-swatch:not(.empty))
      box-shadow: inset 0 0 0 1px var(--dc-text-muted)

    :deep(.colour-clear)
      margin-right: 0

    &.invalid :deep(.colour-field)
      border-color: var(--dc-required)

    :deep(.placeholder)
      color: var(--dc-text-faint)
</style>
