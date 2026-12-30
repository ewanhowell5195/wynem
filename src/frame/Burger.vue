<script setup>
  defineProps({ open: Boolean, label: { type: String, default: "Menu" } })
</script>

<template>
  <button type="button" class="burger" :class="{ open }" :aria-label="label" :title="label" :aria-expanded="open"><i></i></button>
</template>

<style lang="stylus" scoped>
  .burger
    display: flex
    align-items: center
    justify-content: center
    flex: none
    width: 40px
    height: 40px
    padding: 0
    border: none
    border-radius: var(--ui-radius)
    background: none
    color: inherit
    cursor: pointer
    user-select: none
    transition: background-color var(--ui-speed)

    &:hover
      background-color: var(--burger-hover, var(--ui-field))

    i
      position: relative
      display: block
      transition: transform 75ms cubic-bezier(.55, .055, .675, .19)

      &, &::before, &::after
        content: ""
        width: 22px
        height: 3px
        border-radius: 3px
        background-color: currentColor

      &::before
        position: absolute
        top: -7px
        left: 0
        transition: top 75ms ease .12s, opacity 75ms ease

      &::after
        position: absolute
        bottom: -7px
        left: 0
        transition: bottom 75ms ease .12s, transform 75ms cubic-bezier(.55, .055, .675, .19)

    &.open i
      transform: rotate(45deg)
      transition-delay: .12s
      transition-timing-function: cubic-bezier(.215, .61, .355, 1)

      &::before
        top: 0
        opacity: 0
        transition: top 75ms ease, opacity 75ms ease .12s

      &::after
        bottom: 0
        transform: rotate(-90deg)
        transition: bottom 75ms ease, transform 75ms cubic-bezier(.215, .61, .355, 1) .12s
</style>
