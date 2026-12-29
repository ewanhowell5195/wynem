<script setup>
  import { ref } from "vue"
  import { moveItem, useReorder } from "../../lib/reorder.js"

  const props = defineProps({ item: String, ordered: Boolean })

  const items = defineModel({ type: Array })
  const list = ref()

  const { placeOf, offset, start, move, drop, onKey, cancel, dragging, isHeld } = useReorder(list, {
    box: ".row",
    handle: ".grip",
    count: () => items.value.length,
    onMove: (from, to) => items.value = moveItem(items.value, from, to)
  })
</script>

<template>
  <div ref="list" class="sortable" :class="{ dragging }">
    <div v-for="(entry, i) of items" :key="i" class="row" :class="{ held: isHeld(i) }" :style="offset(i)">
      <button v-if="ordered" type="button" class="grip" :disabled="items.length < 2" :title="`Drag to reorder this ${props.item}`" :aria-label="`${props.item} ${i + 1}. Use the arrow keys to change its order.`" @pointerdown="$event.button || start($event, i)" @pointermove="move" @pointerup="drop" @pointercancel="cancel" @keydown="onKey($event, i)">
        <span class="dots"></span>
        <span class="number">{{ placeOf(i) + 1 }}</span>
      </button>
      <slot :entry="entry" :index="i" />
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .sortable
    position: relative
    display: flex
    flex-direction: column
    gap: 8px

  .row
    display: flex
    align-items: stretch
    border-radius: 8px
    background-color: var(--color-inset, var(--color-grey))

  .held
    position: relative
    z-index: 1
    box-shadow: 0 6px 16px rgba(0, 0, 0, .5)

  .dragging .row:not(.held)
    transition: transform .15s

  .grip
    flex-shrink: 0
    display: flex
    align-items: center
    gap: 10px
    padding: 0 12px
    border: none
    border-radius: 8px 0 0 8px
    background: none
    color: var(--dc-text-muted)
    font: inherit
    font-weight: 700
    cursor: grab
    touch-action: none
    user-select: none

    &:hover
      background-color: var(--color-grey-lighter)
      color: var(--color-text-white)

    &:disabled
      pointer-events: none

      .dots
        visibility: hidden

  .held .grip
    cursor: grabbing

  .dots
    width: 10px
    height: 18px
    background: radial-gradient(circle, currentColor 1.5px, transparent 2px) 0 0 / 5px 6px

  .number
    min-width: 1.2em
    text-align: center
</style>
