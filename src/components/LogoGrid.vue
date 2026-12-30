<script setup>
  import { ref, computed, onMounted, onBeforeUnmount } from "vue"

  defineProps({ fade: { type: String, default: "bottom" } })

  const angle = 8 * Math.PI / 180
  const tile = 96
  const root = ref()
  const size = ref({ width: 0, height: 0 })
  const motion = []
  let observer

  function rowMotion(i) {
    motion[i] ??= { speed: .8 + Math.random() * .45, phase: Math.random() }
    return motion[i]
  }

  const layout = computed(() => {
    const { width, height } = size.value
    if (!width) return null
    const across = width * Math.cos(angle) + height * Math.sin(angle) + tile * 2
    const down = width * Math.sin(angle) + height * Math.cos(angle) + tile * 2
    const count = Math.ceil(down / tile)
    const rows = Array.from({ length: count }, (_, i) => {
      const { speed, phase } = rowMotion(i)
      const duration = tile / (8 * speed)
      return { animationDuration: `${duration}s`, animationDelay: `${-phase * duration}s`, animationDirection: i % 2 ? "reverse" : "normal" }
    })
    return { rows, grid: { width: `${across}px`, left: `${(width - across) / 2}px`, top: `${(height - count * tile) / 2}px` } }
  })

  onMounted(() => {
    observer = new ResizeObserver(([entry]) => size.value = { width: entry.contentRect.width, height: entry.contentRect.height })
    observer.observe(root.value)
  })

  onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div class="logo-grid" ref="root" :style="{ '--tile': `${tile}px`, '--fade': `to ${fade}` }">
    <div v-if="layout" class="rows" :style="layout.grid">
      <div v-for="row of layout.rows" class="row" :style="row"></div>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .logo-grid
    position: absolute
    inset: 0
    overflow: hidden
    pointer-events: none
    opacity: .08
    mask-image: linear-gradient(to right, #000, rgba(0, 0, 0, .14) 32%, rgba(0, 0, 0, .14) 68%, #000), linear-gradient(var(--fade), #000 60%, transparent)
    mask-composite: intersect

  .rows
    position: absolute
    rotate: -8deg

  .row
    width: calc(100% + var(--tile))
    height: var(--tile)
    background-image: url("/assets/images/logo/wynem.svg")
    background-size: var(--tile) var(--tile)
    background-repeat: repeat-x
    animation-name: drift
    animation-timing-function: linear
    animation-iteration-count: infinite

  @keyframes drift
    to
      translate: calc(var(--tile) * -1)

  @media (prefers-reduced-motion: reduce)
    .row
      animation: none
</style>
