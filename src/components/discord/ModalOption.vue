<script setup>
  import Icon from "../Icon.js"

  defineProps({
    option: Object,
    radio: Boolean
  })
</script>

<template>
  <label class="modal-option">
    <div v-if="radio" class="modal-radio" :class="{ checked: option.checked }"></div>
    <div v-else class="modal-checkbox" :class="{ checked: option.checked }"><Icon name="check-bold" /></div>
    <div>
      <div :class="{ 'modal-radio-label': radio }">{{ option.label }}</div>
      <div v-if="option.description">{{ option.description }}</div>
    </div>
  </label>
</template>

<style lang="stylus" scoped>
  .modal-option
    display: flex
    align-items: flex-start
    gap: 12px
    cursor: pointer
    user-select: none

    > div:last-child
      display: flex
      flex-direction: column
      gap: 4px

      > div:first-child
        font-size: 16px
        line-height: 20px
        color: var(--color-text-white)

        &.modal-radio-label
          color: var(--dc-text)

      > div:nth-child(2)
        font-size: 14px
        line-height: 18px
        color: var(--dc-text-soft)

  .modal-checkbox
    width: 20px
    height: 20px
    border-radius: 4px
    border: 1px solid var(--dc-border-checkbox)
    background-color: var(--dc-input-bg)
    flex-shrink: 0
    display: flex
    align-items: center
    justify-content: center
    box-sizing: border-box
    transition: background-color .17s, border-color .17s

    svg
      width: 18px
      height: 18px
      fill: var(--color-text-white)
      opacity: 0
      transition: opacity .17s

    &.checked
      background-color: var(--dc-blurple)
      border-color: var(--dc-border)

      svg
        opacity: 1

  .modal-radio
    width: 20px
    height: 20px
    border-radius: 50%
    border: 1px solid var(--dc-border-checkbox)
    background-color: var(--dc-input-bg)
    flex-shrink: 0
    position: relative
    box-sizing: border-box
    transition: background-color .17s, border-color .17s

    &.checked
      background-color: var(--dc-blurple)
      border-color: var(--dc-border)

      &::after
        content: ""
        position: absolute
        inset: 0
        margin: auto
        width: 8px
        height: 8px
        border-radius: 50%
        background-color: var(--color-text-white)
</style>
