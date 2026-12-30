<script setup>
  defineProps({ value: null, disabled: Boolean })

  const picked = defineModel()
</script>

<template>
  <label class="radio" :class="{ disabled }">
    <input type="radio" v-model="picked" :value="value" :disabled="disabled">
    <i></i>
    <span><slot></slot></span>
  </label>
</template>

<style lang="stylus" scoped>
  .radio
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

      &::after
        transform: scale(1)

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
    border-radius: 50%
    transition: border-color var(--ui-speed), box-shadow var(--ui-speed)

    &::after
      content: ""
      width: 8px
      height: 8px
      border-radius: 50%
      background-color: var(--ui-blue)
      transform: scale(0)
      transition: transform var(--ui-speed)
</style>
