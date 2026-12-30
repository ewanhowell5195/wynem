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
  .checkbox
    position: relative
    display: inline-flex
    align-items: center
    gap: var(--ui-space-2)
    cursor: pointer
    user-select: none

    &:hover input:not(:checked) + i
      border-color: var(--ui-text-muted)

    &.disabled
      opacity: .45
      pointer-events: none

  input
    position: absolute
    opacity: 0
    pointer-events: none

    &:checked + i
      border-color: var(--ui-blue)
      background-color: var(--ui-blue)

      svg
        opacity: 1

    &:focus-visible + i
      box-shadow: 0 0 0 3px var(--ui-blue-ring)

  i
    display: flex
    align-items: center
    justify-content: center
    flex: none
    width: 18px
    height: 18px
    border: 1.5px solid var(--ui-line-control)
    border-radius: var(--ui-radius-small)
    transition: border-color var(--ui-speed), background-color var(--ui-speed), box-shadow var(--ui-speed)

  svg
    width: 14px
    height: 14px
    fill: var(--ui-on-blue)
    opacity: 0
</style>
