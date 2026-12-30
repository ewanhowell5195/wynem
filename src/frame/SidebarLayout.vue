<script setup>
  import { ref, watch, nextTick } from "vue"
  import { useRoute } from "vue-router"
  import Icon from "../components/Icon.js"

  defineProps({ label: String })

  const route = useRoute()
  const drawer = ref()
  const open = ref(false)

  async function openMenu() {
    open.value = true
    await nextTick()
    drawer.value.showModal()
    drawer.value.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest" })
  }

  function onDrawerClick(e) {
    if (e.target === drawer.value || e.target.closest("a")) open.value = false
  }

  watch(() => route.path, () => open.value = false)
</script>

<template>
  <div class="layout frame-column">
    <aside><div class="side"><slot name="nav"></slot></div></aside>
    <button type="button" class="bar" @click="openMenu"><Icon name="menu" /><slot name="bar"></slot></button>
    <Transition name="drawer">
      <dialog v-if="open" ref="drawer" class="ui-level-2" :aria-label="label" @cancel.prevent="open = false" @click="onDrawerClick">
        <div class="sheet"><slot name="nav"></slot></div>
      </dialog>
    </Transition>
    <div class="content"><slot></slot></div>
  </div>
</template>

<style lang="stylus" scoped>
  .layout
    --bar-height: 0px
    display: flex
    align-items: flex-start

  aside
    flex: none
    align-self: stretch
    width: 264px
    margin-left: calc(var(--ui-space-3) * -1)
    border-right: 1px solid var(--ui-line)

  .side
    position: sticky
    top: var(--frame-nav)
    z-index: 1
    display: flex
    flex-direction: column
    max-height: calc(100vh - var(--frame-nav))
    padding: var(--ui-space-7) var(--ui-space-4) 0 var(--ui-space-3)

    > :slotted(*)
      min-height: 0

  .content
    flex: 1
    display: flex
    flex-direction: column
    min-width: 0
    min-height: calc(100vh - var(--frame-nav) - var(--bar-height))
    padding: var(--ui-space-8) 0 var(--ui-space-5) var(--ui-space-7)
    container: page / inline-size

  .bar, dialog
    display: none

  @media (max-width: 1000px)
    .layout
      --bar-height: 49px
      flex-direction: column
      align-items: stretch

    aside
      display: none

    .bar
      position: sticky
      top: var(--frame-nav)
      z-index: 25
      display: flex
      align-items: center
      gap: var(--ui-space-3)
      height: var(--bar-height)
      margin: 0 calc(var(--frame-pad) * -1)
      padding: 0 var(--frame-pad)
      border: none
      border-bottom: 1px solid var(--ui-line)
      background-color: var(--ui-grey-1)
      color: var(--ui-text)
      font: var(--ui-type-strong)
      text-align: left
      cursor: pointer
      user-select: none

      &:focus-visible
        outline: none
        box-shadow: inset 0 0 0 3px var(--ui-blue-ring)

      :slotted(span:last-child)
        min-width: 0
        overflow: hidden
        text-overflow: ellipsis
        white-space: nowrap

      > svg
        flex: none
        width: 20px
        height: 20px
        fill: var(--ui-text-soft)

    dialog
      width: 100%
      height: 100%
      max-width: none
      max-height: none
      padding: 0
      border: none
      background-color: rgba(0, 0, 0, .55)
      color: inherit
      overscroll-behavior: contain

      &[open]
        display: block

      &::backdrop
        background: none

    .sheet
      width: 300px
      max-width: calc(100vw - 56px)
      height: 100%
      padding: var(--ui-space-4)
      background-color: var(--ui-surface)
      box-shadow: var(--ui-shadow-raised)
      overflow: hidden auto

    .content
      padding: var(--ui-space-7) 0 var(--ui-space-4)

  .content:not(:has(> .form-bar))
    padding-bottom: var(--ui-space-9)

  .drawer-enter-active, .drawer-leave-active
    transition: background-color .2s

    .sheet
      transition: transform .2s

  .drawer-enter-from, .drawer-leave-to
    background-color: transparent

    .sheet
      transform: translateX(-100%)

  @media (prefers-reduced-motion: reduce)
    .drawer-enter-active .sheet, .drawer-leave-active .sheet
      transition: none
</style>
