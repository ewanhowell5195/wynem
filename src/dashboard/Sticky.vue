<script setup>
  import { ref, onMounted, onBeforeUnmount } from "vue"

  const box = ref()
  const height = ref(0)

  let observer

  onMounted(() => {
    observer = new ResizeObserver(() => height.value = box.value.offsetHeight)
    observer.observe(box.value)
  })

  onBeforeUnmount(() => observer.disconnect())
</script>

<template>
  <div ref="box" class="sticky" :style="{ '--sticky-height': `${height}px` }"><slot></slot></div>
</template>

<style lang="stylus" scoped>
  .sticky
    min-width: 0

  @container dashboard (min-width: 860px)
    .sticky
      position: sticky
      top: unquote("min(var(--frame-nav) + var(--ui-space-5), 100vh - var(--sticky-height) - var(--ui-space-5))")
</style>
