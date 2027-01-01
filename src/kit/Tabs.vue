<script setup>
  import FluidTabs from "fluid-tabs-vue"
  import { tabModel } from "./options.js"

  const props = defineProps({ tabs: Array })

  const value = defineModel()

  const { items, active } = tabModel(() => props.tabs, value)
</script>

<template>
  <FluidTabs class="tabs" v-model="active" :tabs="items" tab-style="pill" />
</template>

<style lang="stylus" scoped>
  .tabs
    min-width: 0
    max-width: 100%

    :deep(.tab-bar)
      --tab-tease-x: 4px
      gap: var(--ui-space-1)
      width: 100%
      margin: 0
      padding: 0

    :deep(.tab-bar-button)
      height: var(--ui-control-small)
      padding: 0 var(--ui-space-4)
      border: none
      border-radius: var(--ui-radius)
      color: var(--ui-text-muted)
      font: var(--ui-type-body)
      font-weight: 500

      &:hover
        color: var(--ui-text)

      &:focus-visible
        outline: 2px solid var(--ui-blue)
        outline-offset: -2px

    :deep(.tab-bar-button.active), :deep(.tab-bar-button-reveal)
      color: var(--ui-text)

    :deep(.tab-bar-active)
      border-radius: var(--ui-radius)
      background: var(--ui-button)

    :deep(.tab-bar:not(:has(.tab-bar-active)) .tab-bar-button:first-child)
      background: var(--ui-button)
      color: var(--ui-text)
</style>
