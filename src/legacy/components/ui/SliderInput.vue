<script setup>
  import NumberInput from "./NumberInput.vue"

  defineOptions({ inheritAttrs: false })
  defineProps({ min: Number, max: Number, unit: String, integer: Boolean, invalid: Boolean })

  const number = defineModel({ type: Number })
</script>

<template>
  <div class="slider">
    <input v-model.number="number" type="range" v-bind="$attrs" :min="min" :max="max" :style="{ '--filled': `${(number - min) / (max - min) * 100}%` }">
    <div class="number" :class="{ invalid }">
      <NumberInput v-model="number" v-bind="$attrs" :min="min" :max="max" :unit="unit" :integer="integer" />
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .slider
    display: flex
    align-items: center
    gap: 16px

  .number
    flex-shrink: 0
    width: 90px

    :deep(label)
      height: 44px

    &.invalid :deep(label)
      border-color: var(--dc-required)

  input
    flex: 1
    min-width: 0
    height: 24px
    margin: 0
    border-radius: 4px
    background: none
    appearance: none
    cursor: pointer
    user-select: none

    &::-webkit-slider-runnable-track
      height: 8px
      border-radius: 4px
      background: linear-gradient(to right, var(--color-blue) var(--filled), var(--color-grey-lighter) var(--filled))

    &::-moz-range-track
      height: 8px
      border-radius: 4px
      background: linear-gradient(to right, var(--color-blue) var(--filled), var(--color-grey-lighter) var(--filled))

    &::-webkit-slider-thumb
      width: 20px
      height: 20px
      margin-top: -6px
      border: none
      border-radius: 50%
      background-color: var(--color-text-white)
      appearance: none

    &::-moz-range-thumb
      width: 20px
      height: 20px
      border: none
      border-radius: 50%
      background-color: var(--color-text-white)

    &:focus-visible
      outline: 2px solid var(--color-blue)
      outline-offset: 4px
</style>
