<script setup>
  import { ref, watch } from "vue"
  import { useRoute } from "vue-router"
  import FrameNav from "./Nav.vue"
  import FrameMenu from "./Menu.vue"
  import FrameFooter from "./Footer.vue"

  defineProps({ full: Boolean, reading: Boolean, left: Boolean, flush: Boolean })

  const route = useRoute()
  const menuOpen = ref(false)

  watch(() => route.fullPath, () => menuOpen.value = false)
</script>

<template>
  <div class="frame" :class="{ full, flush }">
    <FrameNav :current="route.path" :open="menuOpen" @menu="menuOpen = !menuOpen" />
    <main :class="{ reading, left }">
      <slot></slot>
    </main>
    <FrameFooter />
    <FrameMenu :current="route.path" :open="menuOpen" @close="menuOpen = false" />
  </div>
</template>

<style lang="stylus" scoped>
  .frame
    --frame-nav: 57px
    --frame-pad: 24px
    --frame-wide: 1280px
    --frame-narrow: 840px
    --frame-width: var(--frame-wide)

  main
    min-height: calc(100vh - var(--frame-nav))
    padding-bottom: var(--ui-space-10)

    &.reading
      --frame-width: var(--frame-narrow)

    &.left
      --frame-width: var(--frame-wide)
      --frame-measure: var(--frame-narrow)

  .full :deep(.nav)
    --frame-width: 100%

  @media (max-width: 767px)
    .frame
      --frame-pad: 16px

    main
      padding-bottom: var(--ui-space-9)

  .flush main
    padding-bottom: 0
</style>

<style lang="stylus">
  .frame-column
    width: 100%
    max-width: calc(var(--frame-width) + var(--frame-pad) * 2)
    margin: 0 auto
    padding-left: var(--frame-pad)
    padding-right: var(--frame-pad)
</style>
