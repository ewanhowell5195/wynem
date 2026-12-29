<script setup>
  import Icon from "../Icon.js"
  import Link from "../Link.vue"

  defineProps({ to: String, href: String, icon: String, secondary: Boolean, danger: Boolean, submit: Boolean, disabled: Boolean, loading: Boolean })
</script>

<template>
  <component :is="to ? Link : href ? 'a' : 'button'" class="button" :class="{ secondary, danger, loading }" v-bind="to ? { to } : href ? { href } : { type: submit ? 'submit' : 'button', disabled: disabled || loading }" :aria-busy="loading || undefined">
    <Icon v-if="icon" :name="icon" />
    <span><slot></slot></span>
    <i v-if="loading" class="spinner"></i>
  </component>
</template>

<style lang="stylus" scoped>
  @import "../../styles/buttons.styl"

  button
    border: none
    font: inherit
    font-weight: 700

    &:disabled
      opacity: .6
      pointer-events: none

  .loading
    position: relative

    &:disabled
      opacity: 1

    & > :not(.spinner)
      visibility: hidden

  .spinner
    position: absolute
    inset: 0
    margin: auto
    box-sizing: border-box
    width: 20px
    height: 20px
    border: 3px solid rgba(255, 255, 255, .35)
    border-top-color: white
    border-radius: 50%
    animation: spin .7s linear infinite

  @keyframes spin
    to
      transform: rotate(360deg)

  .danger
    background-color: var(--dc-red)

    &:hover
      background-color: var(--dc-red-hover)
</style>
