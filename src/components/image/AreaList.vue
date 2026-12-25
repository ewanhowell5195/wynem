<script setup>
  import { ref, nextTick } from "vue"
  import { sampleColours } from "./samples.js"
  import Icon from "../Icon.js"
  import { isDistorted } from "../../lib/quads.js"

  const props = defineProps({ areas: Array, problems: Array, max: Number })
  const emit = defineEmits(["move", "add"])

  const selected = defineModel("selected", { type: Number })

  const DRAG_DISTANCE = 5

  const list = ref()
  const drag = ref()

  const boxes = () => Array.from(list.value.querySelectorAll(".area"))

  function placeOf(i) {
    if (!drag.value) return i
    const { from, to } = drag.value
    if (i === from) return to
    if (from < i && i <= to) return i - 1
    if (to <= i && i < from) return i + 1
    return i
  }

  function offset(i) {
    if (!drag.value?.moving) return
    const { from, dx, dy, places } = drag.value
    const [x, y] = i === from ? [dx, dy] : [places[placeOf(i)].x - places[i].x, places[placeOf(i)].y - places[i].y]
    return { transform: `translate(${x}px, ${y}px)` }
  }

  function start(e, i) {
    if (e.button) return
    selected.value = i
    drag.value = { from: i, to: i, x: e.clientX, y: e.clientY, dx: 0, dy: 0, moving: false, places: boxes().map(box => ({ x: box.offsetLeft, y: box.offsetTop })) }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function move(e) {
    if (!drag.value) return
    const { from, x, y, moving, places } = drag.value
    const [dx, dy] = [e.clientX - x, e.clientY - y]
    if (!moving && Math.hypot(dx, dy) < DRAG_DISTANCE) return
    const distances = places.map(place => Math.hypot(place.x - places[from].x - dx, place.y - places[from].y - dy))
    Object.assign(drag.value, { dx, dy, moving: true, to: distances.indexOf(Math.min(...distances)) })
  }

  function drop() {
    if (!drag.value) return
    const { from, to } = drag.value
    drag.value = null
    if (from !== to) emit("move", from, to)
  }

  function onClick(e, i) {
    if (!e.detail) selected.value = i
  }

  async function onKey(e, i) {
    const by = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key]
    if (!by) return
    e.preventDefault()
    if (!props.areas[i + by]) return
    emit("move", i, i + by)
    await nextTick()
    boxes()[i + by].focus()
  }

  const describe = area => `${isDistorted(area) ? "Distorted" : area.type === "rotated" ? "Rotated" : "Simple"}, ${area.location === "behind" ? "behind" : "in front"}`
</script>

<template>
  <div ref="list" class="areas" :class="{ dragging: drag?.moving }">
    <button
      v-for="(area, i) of areas"
      :key="i"
      type="button"
      class="area"
      :class="{ active: i === selected, invalid: problems[i], held: drag?.moving && i === drag.from }"
      :style="offset(i)"
      :aria-pressed="i === selected"
      :aria-label="`Image ${i + 1}. Use the arrow keys to change its order.`"
      @pointerdown="start($event, i)"
      @pointermove="move"
      @pointerup="drop"
      @pointercancel="drag = null"
      @click="onClick($event, i)"
      @keydown="onKey($event, i)"
    >
      <span class="number" :style="{ background: sampleColours[placeOf(i)] }">{{ placeOf(i) + 1 }}</span>
      <span class="text">
        <span class="name">Image {{ placeOf(i) + 1 }}</span>
        <span class="details">{{ describe(area) }}</span>
      </span>
      <span v-if="areas.length > 1" class="grip"></span>
    </button>
    <button v-if="areas.length < max" type="button" class="add" @click="emit('add')"><Icon name="add" />Add image</button>
  </div>
</template>

<style lang="stylus" scoped>
  .areas
    display: grid
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr))
    gap: 12px

  button
    display: flex
    align-items: center
    gap: 12px
    min-width: 0
    min-height: 60px
    padding: 8px 12px
    border: 2px solid var(--color-grey-lighter)
    border-radius: 8px
    background-color: var(--color-grey)
    color: inherit
    font: inherit
    text-align: left
    cursor: pointer
    user-select: none

    &:hover
      border-color: var(--color-secondary)

  .area
    touch-action: none

    &.active
      border-color: var(--color-blue)

    &.invalid
      border-color: var(--dc-required)

    &.held
      position: relative
      z-index: 1
      cursor: grabbing
      box-shadow: 0 6px 16px rgba(0, 0, 0, .5)

  .dragging .area:not(.held)
    transition: transform .15s

  .number
    flex-shrink: 0
    display: flex
    align-items: center
    justify-content: center
    width: 36px
    height: 36px
    border-radius: 6px
    font-weight: 700
    color: var(--color-text-white)

  .text
    flex: 1
    min-width: 0

  .name, .details
    display: block
    white-space: nowrap
    overflow: hidden
    text-overflow: ellipsis

  .name
    font-weight: 700

  .details
    font-size: .9rem
    color: var(--dc-text-muted)

  .grip
    flex-shrink: 0
    width: 10px
    height: 18px
    background: radial-gradient(circle, var(--dc-text-muted) 1.5px, transparent 2px) 0 0 / 5px 6px

  .add
    justify-content: center
    gap: 6px
    border-style: dashed
    color: var(--dc-text-muted)
    font-weight: 700

    &:hover
      color: var(--color-text-white)

    svg
      width: 18px
      height: 18px
      fill: currentColor
</style>
