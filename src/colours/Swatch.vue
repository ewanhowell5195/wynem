<script setup>
  import { computed, onBeforeUnmount, ref } from "vue"
  import Icon from "../components/Icon.js"
  import { formatColour } from "./palette.js"

  const props = defineProps({ colour: Object, format: String })

  const copied = ref(false)
  let timer

  const code = computed(() => formatColour(props.colour, props.format))

  async function copy() {
    await navigator.clipboard.writeText(code.value)
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => copied.value = false, 1500)
  }

  onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <button type="button" class="swatch ui-level-2" :class="{ copied }" :aria-label="`Copy ${code}`" @click="copy">
    <i :class="{ clear: colour.alpha < 1 }" :style="{ '--colour': colour.hex }"></i>
    <span><code>{{ copied ? "Copied" : code }}</code><Icon :name="copied ? 'check-bold' : 'copy'" /></span>
  </button>
</template>

<style lang="stylus" scoped>
  .swatch
    display: flex
    flex-direction: column
    min-width: 0
    padding: 0
    border: none
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-surface)
    color: var(--ui-text-soft)
    text-align: left
    overflow: hidden
    cursor: pointer
    user-select: none
    transition: background-color var(--ui-speed), color var(--ui-speed)

    &:hover
      background-color: var(--ui-field)
      color: var(--ui-text)

    &:focus-visible
      outline: 2px solid var(--ui-blue)
      outline-offset: 2px

  i
    height: 80px
    background-color: var(--colour)

  .clear
    background: unquote("linear-gradient(var(--colour), var(--colour)), repeating-conic-gradient(#9A9A9A 0 25%, #666 0 50%) 0 0 / 16px 16px")

  span
    display: flex
    align-items: center
    justify-content: space-between
    gap: var(--ui-space-2)
    flex: 1
    padding: 10px var(--ui-space-3)

  code
    font: var(--ui-type-code)

  svg
    flex: none
    width: 14px
    height: 14px
    opacity: 0
    fill: currentColor
    transition: opacity var(--ui-speed)

  .swatch:hover svg, .swatch:focus-visible svg, .copied svg
    opacity: 1

  .copied svg
    fill: var(--ui-green)
</style>
