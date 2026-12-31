<script setup>
  import Icon from "../components/Icon.js"

  defineProps({ disabled: Boolean })

  const checked = defineModel({ type: Boolean })
</script>

<template>
  <label class="checkbox" :class="{ disabled }">
    <input type="checkbox" v-model="checked" :disabled="disabled">
    <i><Icon name="check-bold" /></i>
    <span><slot></slot></span>
  </label>
</template>

<style lang="stylus" scoped>
  @import "./check.styl"

  i
    border-radius: var(--ui-radius-small)

  input:checked + i
    background-color: var(--ui-blue)

    svg
      opacity: 1

  svg
    width: 14px
    height: 14px
    fill: var(--ui-on-blue)
    opacity: 0
</style>
