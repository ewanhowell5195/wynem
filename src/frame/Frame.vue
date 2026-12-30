<script setup>
  import { ref, watch } from "vue"
  import { useRoute } from "vue-router"
  import { useDevFonts } from "../pages/kit/fonts.js"
  import FrameNav from "./Nav.vue"
  import FrameMenu from "./Menu.vue"
  import FrameFooter from "./Footer.vue"

  defineProps({ full: Boolean, reading: Boolean, left: Boolean, flush: Boolean })

  if (import.meta.env.DEV) useDevFonts()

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
    --frame-pad: 24px
    --frame-wide: 1280px
    --frame-narrow: 840px
    --frame-width: var(--frame-wide)
    display: flex
    flex-direction: column
    min-height: 100vh

  main
    flex: 1

    &.reading
      --frame-width: var(--frame-narrow)

    &.left
      --frame-width: var(--frame-wide)
      --frame-measure: var(--frame-narrow)

  .full :deep(.nav)
    --frame-width: 100%

  .flush :deep(.footer)
    margin-top: 0

  @media (max-width: 767px)
    .frame
      --frame-pad: 16px
</style>

<style lang="stylus">
  .frame-column
    width: 100%
    max-width: calc(var(--frame-width) + var(--frame-pad) * 2)
    margin: 0 auto
    padding-left: var(--frame-pad)
    padding-right: var(--frame-pad)
</style>
