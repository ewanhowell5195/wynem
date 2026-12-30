<script setup>
  import Icon from "../components/Icon.js"
  import Link from "../components/Link.vue"

  defineProps({ icon: String, label: String, to: String, danger: Boolean, small: Boolean, dashed: Boolean, disabled: Boolean })
</script>

<template>
  <component :is="to ? Link : 'button'" class="icon-button" :class="{ danger, small, dashed }" v-bind="to ? { to } : { type: 'button', disabled }" :aria-label="label" :title="label">
    <Icon :name="icon" />
  </component>
</template>

<style lang="stylus" scoped>
  .icon-button
    display: inline-flex
    align-items: center
    justify-content: center
    flex: none
    width: var(--ui-control)
    height: var(--ui-control)
    padding: 0
    border: none
    border-radius: var(--ui-radius)
    background-color: var(--ui-button)
    color: var(--ui-text-muted)
    cursor: pointer
    user-select: none
    transition: background-color var(--ui-speed), color var(--ui-speed), box-shadow var(--ui-speed)

    &:hover
      background-color: var(--ui-button-hover)
      color: var(--ui-text)

    &:active
      background-color: var(--ui-button-active)

    &:focus-visible
      outline: none
      box-shadow: 0 0 0 3px var(--ui-blue-ring)

    &:disabled
      opacity: .45
      pointer-events: none

    svg
      width: 18px
      height: 18px
      fill: currentColor

  .danger:hover
    background-color: unquote("color-mix(in srgb, var(--ui-red) 28%, var(--ui-button-hover))")
    color: var(--ui-red-text)

  .danger:active
    background-color: unquote("color-mix(in srgb, var(--ui-red) 38%, var(--ui-button-hover))")

  .dashed
    border: 1px dashed var(--ui-line-control)
    background: none

    &:hover, &:active
      border-color: var(--ui-text-muted)
      background: none

  .small
    width: var(--ui-control-small)
    height: var(--ui-control-small)
</style>
