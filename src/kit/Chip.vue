<script setup>
  import Icon from "../components/Icon.js"

  defineProps({ colour: String, name: String, removable: Boolean, invalid: Boolean, add: Boolean })
  defineEmits(["remove"])
</script>

<template>
  <button v-if="add" type="button" class="chip add">
    <Icon name="add" />
    <slot></slot>
  </button>
  <span v-else class="chip" :class="{ invalid }">
    <i v-if="colour" :style="{ backgroundColor: colour }"></i>
    <span class="text"><slot>{{ name }}</slot></span>
    <button v-if="removable" type="button" class="remove" :aria-label="name ? `Remove ${name}` : 'Remove'" @click="$emit('remove')"><Icon name="close" /></button>
  </span>
</template>

<style lang="stylus" scoped>
  .chip
    display: inline-flex
    align-items: center
    gap: var(--ui-space-2)
    height: 28px
    padding: 0 var(--ui-space-3)
    border: 1px solid transparent
    border-radius: var(--ui-radius)
    background-color: var(--ui-button)
    color: var(--ui-text)
    font: var(--ui-type-small)
    font-weight: 500
    white-space: nowrap

  span.chip
    max-width: 100%

  .text
    min-width: 0
    overflow: hidden
    text-overflow: ellipsis

  .invalid
    border-color: var(--ui-red)

  i
    flex: none
    width: 10px
    height: 10px
    border-radius: 50%

  svg
    flex: none
    width: 14px
    height: 14px
    fill: currentColor

  .remove
    display: flex
    margin: 0 calc(var(--ui-space-1) * -1) 0 -2px
    padding: 2px
    border: none
    border-radius: var(--ui-radius-small)
    background: none
    color: var(--ui-text-muted)
    cursor: pointer
    user-select: none

    &:hover
      background-color: var(--ui-button-hover)
      color: var(--ui-text)

    &:focus-visible
      outline: none
      box-shadow: 0 0 0 2px var(--ui-blue-ring)

  .add
    gap: var(--ui-space-1)
    border: 1px dashed var(--ui-line-control)
    background: none
    color: var(--ui-text-muted)
    cursor: pointer
    user-select: none
    transition: border-color var(--ui-speed), color var(--ui-speed), box-shadow var(--ui-speed)

    &:hover
      border-color: var(--ui-text-muted)
      color: var(--ui-text)

    &:focus-visible
      outline: none
      box-shadow: 0 0 0 3px var(--ui-blue-ring)
</style>
