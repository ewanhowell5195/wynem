<script setup>
  import { ref } from "vue"
  import AreaList from "./AreaList.vue"
  import AreaPanel from "./AreaPanel.vue"
  import BackgroundPicker from "./BackgroundPicker.vue"
  import ImageStage from "./ImageStage.vue"
  import BotText from "../settings/BotText.vue"
  import Button from "../ui/Button.vue"
  import Modal from "../ui/Modal.vue"
  import { errorsWithin } from "../../lib/fields.js"
  import { isDistorted, scaleArea } from "../../lib/quads.js"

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
    return { type: "simple", coords: [Math.round((width - w) / 2), Math.round((height - h) / 2), w, h], location: "infront" }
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

  function move(from, to) {
    setAreas(image.value.areas.toSpliced(from, 1).toSpliced(to, 0, image.value.areas[from]))
    selected.value = to
  }

  function remove() {
    setAreas(image.value.areas.toSpliced(selected.value, 1))
    selected.value = Math.max(0, selected.value - 1)
  }
</script>

<template>
  <BackgroundPicker v-if="!image" @pick="pickBackground" />
  <div v-else class="editor">
    <img v-if="!size && !broken" class="measure" :src="image.url" alt="" referrerpolicy="no-referrer" @load="onLoad($event.target)" @error="broken = true">
    <div class="columns">
      <div>
        <div v-if="broken" class="broken">The background image couldn't be loaded. Choose a new one to carry on editing.</div>
        <ImageStage v-else-if="size" v-model:selected="selected" :url="image.url" :size="size" :areas="image.areas" @change="change" />
        <div class="tools">
          <Button secondary icon="upload" @click="choosing = true">Change background</Button>
          <div v-if="size" class="hint">{{ size.width }}x{{ size.height }}</div>
        </div>
      </div>
      <div v-if="size && !broken">
        <AreaList v-model:selected="selected" :areas="image.areas" :problems="image.areas.map((area, i) => problem(i))" :max="field.max" @move="move" @add="add" />
        <AreaPanel v-if="image.areas[selected]" :key="selected" :model-value="image.areas[selected]" @update:model-value="change(selected, $event)" @remove="remove" />
        <template v-for="(area, i) of image.areas" :key="i"><BotText v-if="problem(i)" class="problem" role="alert" :text="`Image ${i + 1}: ${problem(i)}`" /></template>
        <div class="hint notes">Each box is where one of the images people give the command will go, in the order above. Drag them into a different order if you need to.{{ image.areas[selected] ? ` ${isDistorted(image.areas[selected]) ? distortedHint : boxHint}` : "" }}</div>
      </div>
    </div>
    <Modal v-if="choosing" title="Change background" @close="choosing = false">
      <BackgroundPicker @pick="pickBackground" />
    </Modal>
  </div>
</template>

<style lang="stylus" scoped>
  .editor
    container: image / inline-size

  .columns
    display: grid
    grid-template-columns: minmax(0, 1fr)
    gap: 20px

  .measure
    position: absolute
    visibility: hidden
    width: 1px
    height: 1px

  .broken
    padding: 40px 20px
    border-radius: 8px
    background-color: var(--color-grey)
    text-align: center
    color: var(--dc-text-muted)

  .tools
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: 12px 16px
    margin-top: 12px

    .button
      padding: 6px 16px
      box-shadow: none

  .hint
    font-size: .9rem
    color: var(--dc-text-muted)

  .notes
    margin-top: 12px

  .problem
    margin-top: 12px
    color: var(--dc-required)

  @container image (min-width: 900px)
    .columns
      grid-template-columns: minmax(0, 1fr) 380px
</style>
