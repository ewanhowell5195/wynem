<script setup>
  import Icon from "../Icon.js"

  const on = defineModel({ type: Boolean })
</script>

<template>
  <button type="button" role="switch" class="toggle" :class="{ on }" :aria-checked="on" @click="on = !on">
    <span><Icon :name="on ? 'check' : 'close'" /></span>
  </button>
</template>

<style lang="stylus" scoped>
  .toggle
    width: 52px
    height: 30px
    padding: 3px
    flex-shrink: 0
    border: none
    border-radius: 15px
    background-color: var(--color-secondary)
    cursor: pointer
    user-select: none
    transition: background-color .15s

    &.on
      background-color: var(--color-blue)

      span
        transform: translateX(22px)

      svg
        fill: var(--color-blue)

    &:focus-visible
      outline: 2px solid var(--color-blue-light)
      outline-offset: 2px

  span
    display: flex
    align-items: center
    justify-content: center
    width: 24px
    height: 24px
    border-radius: 50%
    background-color: var(--color-text-white)
    transition: transform .15s

  svg
    width: 18px
    height: 18px
    fill: var(--color-secondary)
</style>
