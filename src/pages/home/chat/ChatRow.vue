<script setup>
  import { ref, onMounted, onUnmounted } from "vue"

  defineProps({ settled: Boolean })

  const row = ref()
  const inner = ref()
  let observer

  function resize() {
    const height = `${inner.value.getBoundingClientRect().height}px`
    if (height === row.value.style.height) return
    if (getComputedStyle(row.value).transitionDuration !== "0s") row.value.classList.add("moving")
    row.value.style.height = height
  }

  function settle(event) {
    if (event.target === row.value) row.value.classList.remove("moving")
  }

  onMounted(() => {
    observer = new ResizeObserver(resize)
    observer.observe(inner.value)
  })

  onUnmounted(() => observer.disconnect())
</script>

<template>
  <div ref="row" class="row" :class="{ settled }" @transitionend="settle">
    <div ref="inner" class="inner"><slot></slot></div>
  </div>
</template>

<style lang="stylus" scoped>
  .row
    flex: none
    height: 0
    transition: height .28s ease-out

    &.moving
      overflow: hidden

    &.settled
      height: auto

      .inner
        animation: none

    & + .row .inner
      padding-top: 17px

  .inner
    animation: arrive .28s ease-out both

  @keyframes arrive
    from
      opacity: 0
      transform: translateY(8px)

  @media (prefers-reduced-motion: reduce)
    .row
      transition: none

    .inner
      animation: none
</style>
