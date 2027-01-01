<script setup>
  import { ref } from "vue"
  import Button from "../../kit/Button.vue"
  import Empty from "../../kit/Empty.vue"
  import Modal from "../../kit/Modal.vue"
  import { errorsWithin } from "../../lib/fields.js"
  import { isDistorted, scaleArea } from "../../lib/quads.js"
  import Problem from "../Problem.vue"
  import AreaList from "./AreaList.vue"
  import AreaPanel from "./AreaPanel.vue"
  import ImagePicker from "./ImagePicker.vue"
  import ImageStage from "./ImageStage.vue"

  const props = defineProps({ field: Object, errors: Object, invalid: Boolean })

  const image = defineModel({ type: Object })

  const boxHint = "Drag the box to move it, a corner to resize it, a side to stretch it, or the blue handle to rotate it. Hold Shift to rotate in steps. Double click a side or the blue handle to reset it."
  const distortedHint = "Drag the box to move it, or a corner to distort it. Double click a corner to square it up again."

  const selected = ref(0)
  const size = ref()
  const broken = ref(false)
  const choosing = ref(false)

  const setAreas = areas => image.value = Object.assign({}, image.value, { areas })

  const problem = i => errorsWithin(props.errors, "areas.")[i]

  function newArea({ width, height }) {
    const [w, h] = [width, height].map(e => Math.max(1, Math.round(e / 2)))
    return { type: "simple", coords: [Math.round((width - w) / 2), Math.round((height - h) / 2), w, h], location: "infront", shape: "square" }
  }

  function pickBackground({ id, url, width, height }) {
    const old = size.value
    size.value = { width, height }
    broken.value = false
    choosing.value = false
    const areas = image.value?.areas ?? [newArea(size.value)]
    image.value = { background: id, url, areas: old ? areas.map(area => scaleArea(area, width / old.width, height / old.height)) : areas }
  }

  function onLoad({ naturalWidth, naturalHeight }) {
    size.value = { width: naturalWidth, height: naturalHeight }
  }

  function add() {
    selected.value = image.value.areas.length
    setAreas(image.value.areas.concat(newArea(size.value)))
  }

  function change(index, area) {
    setAreas(image.value.areas.with(index, area))
  }

  function remove() {
    setAreas(image.value.areas.toSpliced(selected.value, 1))
    selected.value = Math.max(0, selected.value - 1)
  }
</script>

<template>
  <ImagePicker v-if="!image" title="Choose a background image" label="Background image URL" @pick="pickBackground" />
  <div v-else class="image-areas">
    <img v-if="!size && !broken" class="measure" :src="image.url" alt="" referrerpolicy="no-referrer" @load="onLoad($event.target)" @error="broken = true">
    <div class="columns">
      <div>
        <Empty v-if="broken" class="broken">The background image could not be loaded. Choose a new one to carry on editing.</Empty>
        <ImageStage v-else-if="size" v-model:selected="selected" :url="image.url" :size="size" :areas="image.areas" @change="change" />
        <div class="tools">
          <Button small secondary icon="upload" @click="choosing = true">Change background</Button>
          <span v-if="size" class="hint">{{ size.width }}x{{ size.height }}</span>
        </div>
      </div>
      <div v-if="size && !broken">
        <AreaList v-model:selected="selected" :model-value="image.areas" :problems="image.areas.map((area, i) => problem(i))" :max="field.max" @update:model-value="setAreas" @add="add" />
        <AreaPanel v-if="image.areas[selected]" :key="selected" :model-value="image.areas[selected]" @update:model-value="change(selected, $event)" @remove="remove" />
        <template v-for="(area, i) in image.areas" :key="i"><Problem v-if="problem(i)" :text="`Image ${i + 1}: ${problem(i)}`" /></template>
        <p class="hint">Each box is where one of the images people give the command will go, in the order above. Drag them into a different order if you need to.{{ image.areas[selected] ? ` ${isDistorted(image.areas[selected]) ? distortedHint : boxHint}` : "" }}</p>
      </div>
    </div>
    <Modal v-model="choosing" wide title="Change background"><ImagePicker title="Choose a background image" label="Background image URL" @pick="pickBackground" /></Modal>
  </div>
</template>

<style lang="stylus" scoped>
  .image-areas
    container: image / inline-size

  .columns
    display: grid
    grid-template-columns: minmax(0, 1fr)
    gap: var(--ui-space-5)

  .measure
    position: absolute
    visibility: hidden
    width: 1px
    height: 1px

  .broken.broken
    background-color: var(--ui-field)

  .tools
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: var(--ui-space-3)
    margin-top: var(--ui-space-3)

  .hint
    color: var(--ui-text-muted)
    font: var(--ui-type-small)

  p
    margin: var(--ui-space-3) 0 0

  @container image (min-width: 900px)
    .columns
      grid-template-columns: minmax(0, 1fr) 380px
</style>
