<script setup>
  import { ref, watch, nextTick } from "vue"
  import { useRoute } from "vue-router"
  import DashboardNav from "./DashboardNav.vue"
  import ServerIcon from "./ServerIcon.vue"
  import Icon from "../Icon.js"

  defineProps({ target: Object })
  defineOptions({ inheritAttrs: false })

  const route = useRoute()
  const drawer = ref()
  const open = ref(false)

  async function openMenu() {
    open.value = true
    await nextTick()
    drawer.value.showModal()
  }

  watch(() => route.path, () => open.value = false)
</script>

<template>
  <div class="layout">
    <aside><div class="side"><DashboardNav v-bind="$attrs" :target="target" /></div></aside>
    <button type="button" class="menu" @click="openMenu"><Icon name="menu" /><ServerIcon :server="target" small /><span>{{ target.name }}</span></button>
    <dialog v-if="open" ref="drawer" aria-label="Dashboard menu" @cancel.prevent="open = false" @click="event => (event.target === drawer || event.target.closest('a')) && (open = false)"><DashboardNav v-bind="$attrs" :target="target" /></dialog>
    <main><div class="content"><slot /></div></main>
  </div>
</template>

<style lang="stylus" scoped>
  .layout
    --side-width: 288px
    --menu-height: 0px
    display: flex
    min-height: calc(100vh - var(--header-height) * 2)

  aside
    flex-shrink: 0
    width: var(--side-width)
    min-height: calc(100vh - var(--header-height))
    background-color: var(--color-grey-darker)

  .side
    position: sticky
    top: var(--header-height)
    height: calc(100vh - var(--header-height) * 2)
    overflow: hidden auto

  main
    flex: 1
    min-width: 0
    display: flex
    box-shadow: -5px 0 10px var(--color-box-shadow)

  .content
    display: flex
    flex-direction: column
    width: 100%
    padding: 28px unquote("max(32px, 50% - (var(--content-width) - var(--side-width)) / 2)") 28px unquote("max(32px, 50% - (var(--content-width) + var(--side-width)) / 2)")
    box-sizing: border-box
    container: dashboard / inline-size

  .menu, dialog
    display: none

  @media only screen and (max-width: 1000px)
    .layout
      --menu-height: 48px
      flex-direction: column

    aside
      display: none

    .menu
      position: sticky
      top: var(--header-height)
      z-index: 4
      display: flex
      align-items: center
      gap: 12px
      width: 100%
      height: var(--menu-height)
      padding: 8px 20px
      border: none
      background-color: var(--color-grey-darker)
      box-shadow: var(--box-shadow)
      color: var(--color-text-white)
      font: inherit
      font-weight: 700
      text-align: left
      cursor: pointer
      user-select: none

      span
        min-width: 0
        white-space: nowrap
        overflow: hidden
        text-overflow: ellipsis

      > svg
        width: 24px
        height: 24px
        flex-shrink: 0
        fill: var(--color-text-white)

    dialog
      width: 300px
      max-width: calc(100vw - 56px)
      height: 100%
      max-height: none
      margin: 0
      padding: 0
      border: none
      background-color: var(--color-grey-darker)
      color: inherit
      overscroll-behavior: contain

      &[open]
        display: block
        animation: slide .2s

      &::backdrop
        background-color: rgba(0, 0, 0, .7)

    main
      box-shadow: none

    .content
      padding: 20px

  @keyframes slide
    from
      transform: translateX(-100%)

  @media (prefers-reduced-motion: reduce)
    dialog[open]
      animation: none
</style>
