<script setup>
  import Icon from "../Icon.js"

  defineProps({ name: String, invalid: Boolean })
  const emit = defineEmits(["remove"])
</script>

<template>
  <span class="chip" :class="{ invalid }">
    <span class="content"><slot>{{ name }}</slot></span>
    <button type="button" :title="`Remove ${name}`" @click="emit('remove')"><Icon name="close" /></button>
  </span>
</template>

<style lang="stylus" scoped>
  .chip
    display: flex
    align-items: center
    max-width: 100%
    height: 30px
    border-radius: 6px
    background-color: var(--color-grey-lighter)
    cursor: default

    &.invalid
      box-shadow: 0 0 0 2px var(--dc-required)

  .content
    min-width: 0
    padding-left: 10px
    white-space: nowrap
    overflow: hidden
    text-overflow: ellipsis

  button
    display: flex
    padding: 6px
    border: none
    background: none
    cursor: pointer
    user-select: none

    &:hover svg
      fill: var(--color-text-white)

  svg
    width: 16px
    height: 16px
    fill: var(--dc-text-soft)
</style>
