<script setup>
  import { ref, nextTick } from "vue"
  import { onClickOutside } from "../../lib/outside.js"

  const emit = defineEmits(["open"])

  const container = ref()
  const panel = ref()
  const open = ref(false)
  const upwards = ref(false)
  const shift = ref(0)

  async function toggle() {
    open.value = !open.value
    if (!open.value) return
    upwards.value = false
    shift.value = 0
    await nextTick()
    const { left, right, bottom, height } = panel.value.getBoundingClientRect()
    upwards.value = bottom > innerHeight - 8 && container.value.getBoundingClientRect().top - height - 8 > 0
    shift.value = left < 12 ? 12 - left : Math.min(0, document.documentElement.clientWidth - 12 - right)
    panel.value.querySelector("input")?.focus({ preventScroll: true })
    emit("open")
  }

  function close() {
    open.value = false
  }

  function onKey(e) {
    if (e.key !== "Escape" || !open.value) return
    e.preventDefault()
    e.stopPropagation()
    close()
  }

  onClickOutside(container, close)
</script>

<template>
  <div class="popover" ref="container" @keydown="onKey">
    <slot name="trigger" :toggle="toggle" :open="open" />
    <div v-if="open" class="panel" :class="{ upwards }" :style="{ translate: `${shift}px` }" ref="panel"><slot :close="close" /></div>
  </div>
</template>

<style lang="stylus" scoped>
  .popover
    position: relative
    display: inline-flex

  .panel
    position: absolute
    top: calc(100% + 8px)
    left: 0
    z-index: 5
    display: flex
    flex-direction: column
    gap: 8px
    width: 300px
    max-width: calc(100vw - 48px)
    padding: 12px
    box-sizing: border-box
    border: 2px solid var(--color-grey-lighter)
    border-radius: 8px
    background-color: var(--color-grey)
    box-shadow: 0 10px 20px var(--color-shadow)
    color: var(--color-text-white)
    font-size: 1rem
    font-weight: 400
    line-height: normal
    cursor: default

  .upwards
    top: auto
    bottom: calc(100% + 8px)
</style>
