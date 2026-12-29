<script setup>
  import { ref, watch } from "vue"
  import Icon from "../Icon.js"

  const props = defineProps({
    option: Object,
    radio: Boolean
  })

  const touched = ref(false)

  watch(() => props.option.checked, () => touched.value = true)
</script>

<template>
  <label class="modal-option">
    <div v-if="radio" class="modal-radio" :class="{ checked: option.checked, touched }"></div>
    <div v-else class="modal-checkbox" :class="{ checked: option.checked, touched }"><Icon name="check-bold" /></div>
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

    &:hover
      .modal-checkbox, .modal-radio
        border-color: var(--dc-border-checkbox-hover)

        &.checked
          background-color: var(--dc-blurple-hover)
          border-color: var(--dc-border)

      .modal-radio::before
        background-color: var(--dc-blurple-hover)

  .modal-checkbox, .modal-radio
    width: 20px
    height: 20px
    border: 1px solid var(--dc-border-checkbox)
    background-color: var(--dc-input-bg)
    flex-shrink: 0
    position: relative
    box-sizing: border-box

    &.checked
      background-color: var(--dc-blurple)
      border-color: var(--dc-border)

  .modal-checkbox
    border-radius: 4px
    display: flex
    align-items: center
    justify-content: center

    svg
      width: 18px
      height: 18px
      fill: var(--color-text-white)
      opacity: 0

    &::after
      content: ""
      position: absolute
      inset: 0
      margin: auto
      width: 2.2px
      height: 2.2px
      border-radius: 50%
      background-color: var(--color-text-white)
      opacity: 0

    &.checked svg
      opacity: 1

    &.touched
      svg
        animation: check-out .04s linear

      &::after
        animation: check-dot-out .125s linear

      &.checked
        svg
          animation: check-in .303s linear

        &::after
          animation: check-dot-in .303s linear

  .modal-radio
    border-radius: 50%

    &::before, &::after
      content: ""
      position: absolute
      border-radius: 50%
      transform: scale(0)

    &::before
      inset: -1px
      background-color: var(--dc-blurple)

    &::after
      inset: 0
      margin: auto
      width: 8px
      height: 8px
      background-color: var(--color-text-white)

    &.checked
      &::before, &::after
        transform: none

    &.touched
      &::after
        animation: radio-dot-out .257s linear

      &.checked
        &::before
          animation: radio-fill-in .242s linear

        &::after
          animation: radio-dot-in .27s linear

  @keyframes check-in
    0%, 26.6%
      opacity: 0
      transform: scale(.7)
    26.7%
      opacity: 1
      transform: scale(.7)
    34.7%
      transform: scale(.707)
    55%
      transform: scale(.817)
    78.5%
      transform: scale(1.1)
    95.7%
      transform: scale(1.03)
    100%
      transform: none

  @keyframes check-dot-in
    0%
      opacity: 1
      transform: none
    5%
      transform: scale(1.04)
    26.6%
      opacity: 1
      transform: scale(3)
    26.7%, 100%
      opacity: 0

  @keyframes check-out
    from
      opacity: 1
      transform: none
    to
      opacity: 1
      transform: scale(.75)

  @keyframes check-dot-out
    0%, 31%
      opacity: 0
      transform: scale(2)
    31.1%
      opacity: 1
      transform: scale(2)
    67%
      transform: scale(1.67)
    82%
      transform: scale(1.31)
    91%
      transform: scale(1.07)
    100%
      opacity: 1
      transform: none

  @keyframes radio-fill-in
    0%
      transform: scale(0)
    10%
      transform: scale(.027)
    23%
      transform: scale(.19)
    54%
      transform: scale(1.13)
    76%
      transform: scale(1.05)
    95%, 100%
      transform: none

  @keyframes radio-dot-in
    0%
      transform: scale(0)
    9%
      transform: scale(.12)
    26%
      transform: scale(.63)
    53%
      transform: scale(1.2)
    79%
      transform: scale(1.06)
    95%, 100%
      transform: none

  @keyframes radio-dot-out
    0%, 43%
      transform: none
    68%
      transform: scale(.28)
    100%
      transform: scale(0)
</style>
