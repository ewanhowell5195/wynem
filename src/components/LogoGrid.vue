<script setup>
  defineProps({ fade: { type: String, default: "bottom" } })

  const spread = (i, step) => i * step % 1

  const rows = Array.from({ length: 32 }, (_, i) => {
    const duration = 12 / (.8 + spread(i, .618) * .45)
    return { animationDuration: `${duration.toFixed(2)}s`, animationDelay: `${(-spread(i, .755) * duration).toFixed(2)}s`, animationDirection: i % 2 ? "reverse" : null }
  })
</script>

<template>
  <div class="logo-grid" :style="{ '--fade': `to ${fade}` }">
    <div class="rows">
      <div v-for="row of rows" class="row" :style="row"></div>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .logo-grid
    --tile: 96px
    --angle: 8deg
    container-type: size
    position: absolute
    inset: 0
    overflow: hidden
    pointer-events: none
    opacity: .08
    mask-image: linear-gradient(to right, #000, rgba(0, 0, 0, .14) 32%, rgba(0, 0, 0, .14) 68%, #000), linear-gradient(var(--fade), #000 60%, transparent)
    mask-composite: intersect

  .rows
    position: absolute
    top: 50%
    left: 50%
    width: calc(100cqw * cos(var(--angle)) + 100cqh * sin(var(--angle)) + var(--tile) * 2)
    translate: -50% -50%
    rotate: calc(var(--angle) * -1)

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
