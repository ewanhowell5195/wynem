<script setup>
  import { computed } from "vue"
  import NumberInput from "./NumberInput.vue"

  const props = defineProps({ min: { type: Number, default: 0 }, max: { type: Number, default: 100 }, step: { type: Number, default: 1 }, suffix: { type: String, default: "" }, label: String, editable: Boolean, integer: Boolean, invalid: Boolean, disabled: Boolean })

  const value = defineModel({ type: Number })

  const ratio = computed(() => (value.value - props.min) / (props.max - props.min))
</script>

<template>
  <div class="slider" :class="{ disabled }">
    <input type="range" v-model.number="value" :min="min" :max="max" :step="step" :disabled="disabled" :aria-label="label" :style="{ '--ratio': ratio }">
    <div v-if="editable" class="number"><NumberInput v-model="value" :min="min" :max="max" :unit="suffix" :integer="integer" :invalid="invalid" :aria-label="label" /></div>
    <output v-else>{{ value }}{{ suffix }}</output>
  </div>
</template>

<style lang="stylus" scoped>
  track()
    height: 6px
    border-radius: 3px
    background: linear-gradient(to right, var(--ui-blue) calc(9px + (100% - 18px) * var(--ratio)), var(--ui-button) 0)

  thumb()
    width: 18px
    height: 18px
    border: none
    border-radius: 50%
    background-color: #FFF
    box-shadow: 0 1px 4px rgba(0, 0, 0, .35)

  .slider
    display: flex
    align-items: center
    gap: var(--ui-space-4)

    &.disabled
      opacity: .45
      pointer-events: none

  input[type=range]
    flex: 1
    min-width: 0
    height: 18px
    margin: 0
    appearance: none
    background: none
    cursor: pointer
    user-select: none

    &::-webkit-slider-runnable-track
      track()

    &::-moz-range-track
      track()

    &::-webkit-slider-thumb
      thumb()
      appearance: none
      margin-top: -6px

    &::-moz-range-thumb
      thumb()

    &:focus-visible
      outline: none

      &::-webkit-slider-thumb
        box-shadow: 0 0 0 4px var(--ui-blue-ring)

      &::-moz-range-thumb
        box-shadow: 0 0 0 4px var(--ui-blue-ring)

  .number
    flex: none
    width: 92px

  output
    min-width: 40px
    font: var(--ui-type-code)
    font-size: 13px
    color: var(--ui-text-muted)
    text-align: right
</style>
