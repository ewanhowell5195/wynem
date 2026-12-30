<script setup>
  import Icon from "../components/Icon.js"
  import Link from "../components/Link.vue"
  import Spinner from "./Spinner.vue"

  defineProps({ to: String, href: String, icon: String, secondary: Boolean, ghost: Boolean, dashed: Boolean, danger: Boolean, small: Boolean, submit: Boolean, disabled: Boolean, loading: Boolean })
</script>

<template>
  <component :is="to ? Link : href ? 'a' : 'button'" class="button" :class="{ secondary, ghost, dashed, danger, small, loading }" v-bind="to ? { to } : href ? { href } : { type: submit ? 'submit' : 'button', disabled: disabled || loading }" :aria-busy="loading || undefined">
    <Icon v-if="icon" :name="icon" />
    <span><slot></slot></span>
    <Spinner v-if="loading" class="busy" />
  </component>
</template>

<style lang="stylus" scoped>
  .button
    position: relative
    display: inline-flex
    align-items: center
    justify-content: center
    gap: var(--ui-space-2)
    height: var(--ui-control)
    padding: 0 var(--ui-space-4)
    border: none
    border-radius: var(--ui-radius)
    background-color: var(--ui-blue)
    color: var(--ui-on-blue)
    font: var(--ui-type-strong)
    white-space: nowrap
    text-decoration: none
    cursor: pointer
    user-select: none
    transition: background-color var(--ui-speed), box-shadow var(--ui-speed)

    &:hover
      background-color: var(--ui-blue-hover)

    &:active
      background-color: var(--ui-blue-active)

    &:focus-visible
      outline: none
      box-shadow: 0 0 0 3px var(--ui-blue-ring)

    &:disabled
      opacity: .45
      pointer-events: none

    svg
      width: 18px
      height: 18px
      margin-left: -2px
      fill: currentColor

  .secondary
    background-color: var(--ui-button)
    color: var(--ui-text)

    &:hover
      background-color: var(--ui-button-hover)

    &:active
      background-color: var(--ui-button-active)

  .ghost
    background-color: transparent
    color: var(--ui-blue-text)

    &:hover
      background-color: var(--ui-blue-tint)

    &:active
      background-color: var(--ui-blue-ring)

  .danger
    background-color: var(--ui-red)
    color: var(--ui-on-colour)

    &:hover
      background-color: var(--ui-red-hover)

    &:active
      background-color: var(--ui-red-active)

    &:focus-visible
      box-shadow: 0 0 0 3px var(--ui-red-ring)

  .ghost.danger
    background-color: transparent
    color: var(--ui-red-text)

    &:hover
      background-color: var(--ui-red-tint)

    &:active
      background-color: var(--ui-red-ring)

  .dashed
    border: 1px dashed var(--ui-line-control)
    background: none
    color: var(--ui-text-muted)

    &:hover, &:active
      border-color: var(--ui-text-muted)
      background: none
      color: var(--ui-text)

  .small
    height: var(--ui-control-small)
    padding: 0 var(--ui-space-3)
    font-size: 13px

  .loading
    &:disabled
      opacity: 1

    & > :not(.busy)
      visibility: hidden

  .busy
    position: absolute
    inset: 0
    margin: auto
</style>
