<script setup>
  import { ref } from "vue"
  import Icon from "../../components/Icon.js"

  defineProps({ block: Object })

  const split = ref(50)
</script>

<template>
  <div class="compare" :style="{ '--split': `${split}%` }">
    <img :src="block.before" alt="Before">
    <img class="after" :src="block.after" alt="After">
    <span class="label">Before</span>
    <span class="label end">After</span>
    <input v-model.number="split" type="range" min="0" max="100" step="0.5" aria-label="Compare before and after">
    <div class="line"><span class="handle"><Icon name="compare" /></span></div>
  </div>
</template>

<style lang="stylus" scoped>
  thumb()
    width: 1px
    height: 100%
    border: none
    border-radius: 0
    background: none

  .compare
    position: relative
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-field)
    overflow: hidden
    user-select: none

  img
    display: block
    width: 100%

  .after
    position: absolute
    top: 0
    left: 0
    height: 100%
    background-color: var(--ui-field)
    clip-path: inset(0 0 0 var(--split))

  .label
    position: absolute
    bottom: var(--ui-space-3)
    left: var(--ui-space-3)
    padding: var(--ui-space-1) var(--ui-space-2)
    border-radius: var(--ui-radius)
    background-color: var(--ui-grey-1)
    color: var(--ui-text)
    font: var(--ui-type-caption)

    &.end
      right: var(--ui-space-3)
      left: auto

  input
    position: absolute
    inset: 0
    width: 100%
    height: 100%
    margin: 0
    appearance: none
    background: none
    outline: none
    cursor: ew-resize
    touch-action: pan-y

    &::-webkit-slider-runnable-track
      height: 100%

    &::-webkit-slider-thumb
      thumb()
      appearance: none

    &::-moz-range-thumb
      thumb()

  .line
    position: absolute
    top: 0
    bottom: 0
    left: var(--split)
    width: 2px
    margin-left: -1px
    background-color: var(--ui-on-colour)
    pointer-events: none

  .handle
    position: absolute
    top: 50%
    left: 50%
    display: flex
    align-items: center
    justify-content: center
    width: var(--ui-control)
    height: var(--ui-control)
    border-radius: 50%
    background-color: var(--ui-on-colour)
    transform: translate(-50%, -50%)

    svg
      width: 22px
      height: 22px
      fill: var(--ui-blue)

  input:focus-visible + .line .handle
    box-shadow: 0 0 0 4px var(--ui-blue)
</style>
