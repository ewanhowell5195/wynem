<script setup>
  import { ref, computed, watchEffect } from "vue"
  import { samplePixels, sampleColours } from "./samples.js"
  import { quadTransform } from "../../lib/quads.js"
  import { warp } from "../../lib/warp.js"

  const props = defineProps({ index: Number, corners: Array, width: Number, height: Number })

  const SIZE = 200

  const canvas = ref()

  const transform = computed(() => quadTransform(props.corners, SIZE))

  const bounds = computed(() => {
    const [xs, ys] = [0, 1].map(axis => props.corners.map(corner => corner[axis]))
    const left = Math.max(0, Math.floor(Math.min(...xs)))
    const top = Math.max(0, Math.floor(Math.min(...ys)))
    return { left, top, width: Math.ceil(Math.min(props.width, Math.max(...xs))) - left, height: Math.ceil(Math.min(props.height, Math.max(...ys))) - top }
  })

  const visible = computed(() => bounds.value.width > 0 && bounds.value.height > 0)
  const corners = computed(() => props.corners.map(([x, y]) => [x - bounds.value.left, y - bounds.value.top]))

  watchEffect(() => {
    if (!canvas.value) return
    const { width, height } = bounds.value
    Object.assign(canvas.value, { width, height })
    const pixels = new ImageData(width, height)
    warp(samplePixels(props.index), pixels, corners.value)
    canvas.value.getContext("2d").putImageData(pixels, 0, 0)
  }, { flush: "post" })
</script>

<template>
  <div v-if="transform" class="sample" :style="{ transform, background: sampleColours[index] }">{{ index + 1 }}</div>
  <canvas v-else-if="visible" ref="canvas" :style="{ left: `${bounds.left}px`, top: `${bounds.top}px`, clipPath: `polygon(${corners.map(corner => corner.map(e => `${e}px`).join(' ')).join()})` }"></canvas>
</template>

<style lang="stylus" scoped>
  .sample, canvas
    position: absolute
    pointer-events: none

  .sample
    top: 0
    left: 0
    display: flex
    align-items: center
    justify-content: center
    width: 200px
    height: 200px
    transform-origin: 0 0
    font-size: 110px
    font-weight: 700
    color: var(--color-text-white)
    text-shadow: -3px 3px 1px var(--color-text-shadow)
</style>
