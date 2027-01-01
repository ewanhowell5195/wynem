<script setup>
  import { onMounted, ref, watch } from "vue"
  import { useRoute } from "vue-router"
  import FrameNav from "./Nav.vue"
  import FrameMenu from "./Menu.vue"
  import FrameFooter from "./Footer.vue"
  import { restoreAccount } from "../lib/account.js"
  import { loadBot } from "./bot.js"

  const route = useRoute()
  const menuOpen = ref(false)

  if (!import.meta.env.SSR) restoreAccount()

  watch(() => route.fullPath, () => menuOpen.value = false)
  onMounted(loadBot)
</script>

<template>
  <div class="frame">
    <FrameNav :current="route.path" :open="menuOpen" @menu="menuOpen = !menuOpen" />
    <main><slot></slot></main>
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

  main
    min-height: calc(100vh - var(--frame-nav))

  @media (max-width: 767px)
    .frame
      --frame-pad: 16px
</style>

<style lang="stylus">
  .frame-column
    width: 100%
    max-width: calc(var(--frame-wide) + var(--frame-pad) * 2)
    margin: 0 auto
    padding-left: var(--frame-pad)
    padding-right: var(--frame-pad)
</style>
