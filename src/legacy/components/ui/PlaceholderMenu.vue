<script setup>
  import { ref, nextTick, onMounted, onBeforeUnmount } from "vue"

  defineProps({ items: Array, hint: { type: String, default: "Placeholders change each time the command runs" } })
  const emit = defineEmits(["insert"])

  const container = ref()
  const popout = ref()
  const open = ref(false)
  const upwards = ref(false)
  const height = ref(0)
  const shift = ref(0)

  async function toggle() {
    const margin = 110
    const { top, bottom } = container.value.getBoundingClientRect()
    const above = top - margin
    const below = innerHeight - bottom - margin
    upwards.value = below < 280 && above > below
    height.value = Math.max(140, Math.min(280, upwards.value ? above : below))
    open.value = !open.value
    shift.value = 0
    if (!open.value) return
    await nextTick()
    shift.value = Math.max(0, 12 - popout.value.getBoundingClientRect().left)
  }

  function insert(item) {
    open.value = false
    emit("insert", `{{${item.name}}}`)
  }

  function onPointer(e) {
    if (!container.value.contains(e.target)) open.value = false
  }

  function onKey(e) {
    if (e.key !== "Escape" || !open.value) return
    e.preventDefault()
    e.stopPropagation()
    open.value = false
  }

  onMounted(() => document.addEventListener("pointerdown", onPointer))
  onBeforeUnmount(() => document.removeEventListener("pointerdown", onPointer))
</script>

<template>
  <div class="placeholders" ref="container" @keydown="onKey">
    <button type="button" class="open" :class="{ active: open }" title="Insert a placeholder" aria-label="Insert a placeholder" :aria-expanded="open" @click="toggle">{ }</button>
    <div v-if="open" class="popout" :class="{ upwards }" :style="{ maxHeight: `${height}px`, translate: `${shift}px` }" ref="popout">
      <div class="hint">{{ hint }}</div>
      <button v-for="item of items" :key="item.name" type="button" class="item" @click="insert(item)">
        <span class="name">{{ item.name }}</span>
        <span class="description">{{ item.description }}</span>
      </button>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .placeholders
    position: relative
    flex-shrink: 0

  button
    border: none
    background: none
    color: inherit
    font: inherit
    cursor: pointer
    user-select: none

  .open
    height: 28px
    padding: 0 8px
    border-radius: 6px
    background-color: var(--color-grey-light)
    color: var(--dc-text-soft)
    font-family: var(--font-code)
    font-weight: 700

    &:hover, &.active
      background-color: var(--color-blue)
      color: var(--color-text-white)

  .popout
    position: absolute
    top: calc(100% + 10px)
    right: -8px
    z-index: 4
    width: 320px
    max-width: calc(100vw - 80px)
    overflow: hidden auto
    border: 2px solid var(--color-grey-lighter)
    border-radius: 8px
    background-color: var(--color-grey)
    box-shadow: 0 10px 20px var(--color-shadow)

  .upwards
    top: auto
    bottom: calc(100% + 10px)

  .hint
    padding: 10px 12px
    border-bottom: 2px solid var(--color-grey-lighter)
    font-size: .9rem
    color: var(--dc-text-muted)
    user-select: none

  .item
    display: block
    width: 100%
    padding: 8px 12px
    text-align: left

    &:hover, &:focus-visible
      outline: none
      background-color: var(--color-grey-lighter)

  .name
    display: block
    font-weight: 700

  .description
    font-size: .9rem
    color: var(--dc-text-muted)
</style>
