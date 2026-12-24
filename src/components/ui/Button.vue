<script setup>
  import Icon from "../Icon.js"
  import Link from "../Link.vue"

  defineProps({ to: String, href: String, icon: String, secondary: Boolean, submit: Boolean, disabled: Boolean })
</script>

<template>
  <component :is="to ? Link : href ? 'a' : 'button'" class="button" :class="{ secondary }" v-bind="to ? { to } : href ? { href } : { type: submit ? 'submit' : 'button', disabled }">
    <Icon v-if="icon" :name="icon" />
    <span><slot></slot></span>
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
</style>
