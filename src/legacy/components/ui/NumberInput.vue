<script setup>
  import { ref, watch } from "vue"

  defineOptions({ inheritAttrs: false })
  const props = defineProps({ label: String, unit: String, min: Number, max: Number, integer: Boolean })

  const number = defineModel({ type: Number })
  const text = ref(String(number.value))

  function onInput() {
    if ((props.integer ? /^-?\d+$/ : /^-?\d+(\.\d+)?$/).test(text.value) && !(Number(text.value) < props.min || Number(text.value) > props.max)) number.value = Number(text.value)
  }

  function restore() {
    text.value = String(number.value)
  }

  watch(number, value => {
    if (Number(text.value) !== value || !text.value) restore()
  })
</script>

<template>
  <label>
    <span v-if="label">{{ label }}</span>
    <input v-model="text" v-bind="$attrs" inputmode="numeric" autocomplete="off" @input="onInput" @blur="restore">
    <span v-if="unit">{{ unit }}</span>
  </label>
</template>

<style lang="stylus" scoped>
  label
    display: flex
    align-items: center
    gap: 8px
    min-width: 0
    height: 40px
    padding: 0 10px
    box-sizing: border-box
    border: 2px solid var(--color-grey-lighter)
    border-radius: 8px
    background-color: var(--color-grey)
    cursor: text
    user-select: none

    &:hover
      border-color: var(--color-secondary)

    &:focus-within
      border-color: var(--color-blue)

  span
    flex-shrink: 0
    font-size: .9rem
    color: var(--dc-text-muted)

  input
    flex: 1
    width: 100%
    min-width: 0
    padding: 0
    border: none
    outline: none
    background: none
    color: inherit
    font: inherit
    text-align: right
</style>
