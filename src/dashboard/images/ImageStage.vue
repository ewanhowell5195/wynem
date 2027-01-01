<script setup>
  import { ref, computed, onMounted, onBeforeUnmount } from "vue"
  import { areaCorners, isDistorted, moveArea, moveCorner, resetCorner, resetRotation, resetStretch, resizeArea, rotate, rotateArea, toBox } from "../../lib/quads.js"
  import SampleImage from "./SampleImage.vue"

  const props = defineProps({ url: String, size: Object, areas: Array })
  const emit = defineEmits(["change"])

  const selected = defineModel("selected", { type: Number })

  const MARGIN = .16
  const MAX_HEIGHT = 560
  const TURN_HANDLE = 32
  const DOUBLE_PRESS = { time: 400, distance: 8 }

  const cursors = ["ew-resize", "nwse-resize", "ns-resize", "nesw-resize"]
  const sides = [[-1, -1], [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0]]

  const stage = ref()
  const width = ref(0)
  let drag
  let lastPress
  let observer

  const view = computed(() => {
    const { width: w, height: h } = props.size
    const scale = Math.min(width.value / (w * (1 + MARGIN * 2)), MAX_HEIGHT / (h * (1 + MARGIN * 2)))
    const height = Math.max(200, h * scale * (1 + MARGIN * 2))
    return { scale, height, x: (width.value - w * scale) / 2, y: (height - h * scale) / 2, w: w * scale, h: h * scale }
  })

  const toView = ([x, y]) => [view.value.x + x * view.value.scale, view.value.y + y * view.value.scale]

  const shapes = computed(() => props.areas.map((area, index) => {
    const corners = areaCorners(area).map(toView)
    return { area, index, corners, points: corners.map(e => e.join()).join(" ") }
  }))

  const behind = computed(() => shapes.value.filter(({ area }) => area.location === "behind"))
  const infront = computed(() => shapes.value.filter(({ area }) => area.location !== "behind"))
  const ordered = computed(() => behind.value.concat(infront.value).toSorted((a, b) => (a.index === selected.value) - (b.index === selected.value)))

  const handles = computed(() => {
    const shape = shapes.value[selected.value]
    if (!shape) return []
    const { area, corners } = shape
    if (isDistorted(area)) return corners.map(([x, y], i) => ({ x, y, cursor: "move", action: (dx, dy) => moveCorner(drag.area, i, dx, dy, props.size), reset: () => resetCorner(area, i, props.size) }))
    const box = toBox(area)
    function place(dx, dy) {
      const [x, y] = rotate(dx, dy, box.r)
      const [cx, cy] = toView([box.x, box.y])
      return { x: cx + x, y: cy + y }
    }
    const half = [box.w * view.value.scale / 2, box.h * view.value.scale / 2]
    const resizers = sides.filter(([hx, hy]) => (hx && hy) || half[hx ? 1 : 0] > 22).map(side => Object.assign(place(side[0] * half[0], side[1] * half[1]), {
      cursor: cursors[Math.round((Math.atan2(side[1], side[0]) * 180 / Math.PI + box.r + 360) / 45) % 4],
      action: (dx, dy) => resizeArea(drag.area, side, dx, dy, props.size),
      reset: side[0] && side[1] ? null : () => resetStretch(area, side, props.size)
    }))
    const turner = Object.assign(place(0, -half[1] - TURN_HANDLE), { cursor: "grab", stem: place(0, -half[1]), action: (dx, dy, e) => rotateArea(drag.area, turnedBy(e), e.shiftKey), reset: () => resetRotation(area) })
    return [turner].concat(resizers)
  })

  function angleFromCentre(e) {
    const rect = stage.value.getBoundingClientRect()
    const { x, y } = toBox(drag.area)
    const [cx, cy] = toView([x, y])
    return Math.atan2(e.clientY - rect.top - cy, e.clientX - rect.left - cx) * 180 / Math.PI
  }

  const turnedBy = e => angleFromCentre(e) - drag.angle

  function start(e, index, action) {
    if (e.button) return
    selected.value = index
    drag = { index, action, area: props.areas[index], x: e.clientX, y: e.clientY }
    if (!isDistorted(drag.area)) drag.angle = angleFromCentre(e)
    stage.value.setPointerCapture(e.pointerId)
  }

  function press(e, handle, index) {
    const again = lastPress?.area === selected.value && lastPress.index === index && e.timeStamp - lastPress.time < DOUBLE_PRESS.time && Math.hypot(e.clientX - lastPress.x, e.clientY - lastPress.y) < DOUBLE_PRESS.distance
    if (again && handle.reset) {
      lastPress = null
      return emit("change", selected.value, handle.reset())
    }
    lastPress = { area: selected.value, index, time: e.timeStamp, x: e.clientX, y: e.clientY }
    start(e, selected.value, handle.action)
  }

  function move(e) {
    if (!drag) return
    emit("change", drag.index, drag.action((e.clientX - drag.x) / view.value.scale, (e.clientY - drag.y) / view.value.scale, e))
  }

  function stop() {
    drag = null
  }

  const startMove = (e, index) => start(e, index, (dx, dy) => moveArea(drag.area, dx, dy, props.size))

  function nudge(e, index) {
    const steps = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }
    if (!steps[e.key]) return
    e.preventDefault()
    const by = e.shiftKey ? 10 : 1
    emit("change", index, moveArea(props.areas[index], steps[e.key][0] * by, steps[e.key][1] * by, props.size))
  }

  onMounted(() => {
    observer = new ResizeObserver(([entry]) => width.value = entry.contentRect.width)
    observer.observe(stage.value)
  })
  onBeforeUnmount(() => observer.disconnect())
</script>

<template>
  <div ref="stage" class="stage" :style="{ height: `${view.height}px` }" @pointermove="move" @pointerup="stop" @pointercancel="stop">
    <template v-if="width">
      <div class="board" :style="{ left: `${view.x}px`, top: `${view.y}px`, width: `${view.w}px`, height: `${view.h}px` }"></div>
      <SampleImage v-for="shape in behind" :key="shape.index" :index="shape.index" :corners="shape.corners" :round="shape.area.shape === 'round'" :width="width" :height="view.height" />
      <img :src="url" alt="" draggable="false" referrerpolicy="no-referrer" :class="{ enlarged: view.scale > 1 }" :style="{ left: `${view.x}px`, top: `${view.y}px`, width: `${view.w}px`, height: `${view.h}px` }">
      <SampleImage v-for="shape in infront" :key="shape.index" :index="shape.index" :corners="shape.corners" :round="shape.area.shape === 'round'" :width="width" :height="view.height" />
      <div class="outside" :style="{ left: `${view.x}px`, top: `${view.y}px`, width: `${view.w}px`, height: `${view.h}px` }"></div>
      <svg>
        <polygon v-for="shape in ordered" :key="shape.index" :points="shape.points" :class="{ selected: shape.index === selected, behind: shape.area.location === 'behind' }" tabindex="0" role="button" :aria-label="`Image ${shape.index + 1}. Use the arrow keys to move it.`" @focus="selected = shape.index" @touchstart.prevent @pointerdown="startMove($event, shape.index)" @keydown="nudge($event, shape.index)" />
        <g v-for="(handle, i) in handles" :key="i" :style="{ cursor: handle.cursor }" @touchstart.prevent @pointerdown="press($event, handle, i)">
          <line v-if="handle.stem" :x1="handle.stem.x" :y1="handle.stem.y" :x2="handle.x" :y2="handle.y" />
          <circle class="reach" :cx="handle.x" :cy="handle.y" r="14" />
          <circle class="handle" :class="{ turner: handle.stem }" :cx="handle.x" :cy="handle.y" r="6" />
        </g>
      </svg>
    </template>
  </div>
</template>

<style lang="stylus" scoped>
  .stage
    position: relative
    overflow: hidden
    box-sizing: content-box
    border: 1px solid var(--ui-line-strong)
    border-radius: var(--ui-radius)
    background-color: var(--ui-field)
    user-select: none

  .board, .outside, img
    position: absolute

  .board
    background: repeating-conic-gradient(#3A3A3E 0 25%, #2B2B2E 0 50%) 0 0 unquote("/") 20px 20px

  img
    max-width: none
    pointer-events: none

  .enlarged
    image-rendering: pixelated

  .outside
    box-shadow: 0 0 0 9999px rgba(0, 0, 0, .5)
    outline: 1px solid var(--ui-line-control)
    pointer-events: none

  svg
    position: absolute
    inset: 0
    width: 100%
    height: 100%

  polygon
    fill: transparent
    stroke: rgba(255, 255, 255, .7)
    stroke-width: 1.5px
    cursor: move
    outline: none

    &.behind
      stroke-dasharray: 6 5

    &.selected
      stroke: #FFF
      stroke-width: 2px

  line
    stroke: #FFF
    stroke-width: 2px

  .reach
    fill: transparent

  .handle
    fill: #FFF
    stroke: var(--ui-blue)
    stroke-width: 3px

  .turner
    fill: var(--ui-blue)
    stroke: #FFF
</style>
