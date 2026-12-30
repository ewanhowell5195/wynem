<script setup>
  defineProps({ disabled: Boolean })

  const on = defineModel({ type: Boolean })
</script>

<template>
  <button type="button" role="switch" class="toggle" :class="{ on }" :aria-checked="on" :disabled="disabled" @click="on = !on"><i></i></button>
</template>

<style lang="stylus" scoped>
  .toggle
    flex: none
    width: 42px
    height: 24px
    padding: 3px
    border: none
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-grey-6)
    cursor: pointer
    user-select: none
    transition: background-color var(--ui-speed), box-shadow var(--ui-speed)

    &:hover
      background-color: var(--ui-grey-7)

    &:focus-visible
      outline: none
      box-shadow: 0 0 0 3px var(--ui-blue-ring)

    &:disabled
      opacity: .45
      pointer-events: none

    &.on
      background-color: var(--ui-blue)

      &:hover
        background-color: var(--ui-blue-hover)

      i
        background-color: var(--ui-on-blue)
        transform: translateX(18px)

  i
    display: block
    width: 18px
    height: 18px
    border-radius: var(--ui-radius-small)
    background-color: #FFF
    transition: transform var(--ui-speed)
</style>
