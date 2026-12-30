<script setup>
  import { ref, computed, watch } from "vue"
  import ChoiceBar from "../../kit/ChoiceBar.vue"
  import { same } from "../../lib/fields.js"
  import { defaultColours, readWynemLogo, coloursFromOne, coloursFromPicture, isFromOneColour } from "../../lib/wynemLogo.js"
  import BotText from "../BotText.vue"
  import Problem from "../Problem.vue"
  import WynemAvatar from "../WynemAvatar.vue"
  import ColourInput from "./ColourInput.vue"
  import ImageInput from "./ImageInput.vue"

  const props = defineProps({ default: String, invalid: Boolean })

  const avatar = defineModel()

  const labels = ["Vertical bars", "Horizontal bars", "Background", "Shadow"]

  const modes = [
    { value: "default", label: "Default", hint: "Wynem's usual avatar.", editable: [] },
    { value: "colour", label: "One colour", hint: "Pick one colour and the rest is worked out from it.", editable: [0] },
    { value: "picture", label: "From a picture", hint: "Choose a picture and the colours are taken from it.", editable: [] },
    { value: "custom", label: "Custom", hint: "Choose every colour yourself.", editable: [0, 1, 2, 3] }
  ]

  const saved = ref()
  const mode = ref()
  const unreadable = ref(false)
  let savedUrl
  let ownValue

  const design = computed(() => avatar.value.colours ? avatar.value : saved.value)
  const current = computed(() => modes.find(e => e.value === mode.value) ?? modes.at(-1))

  const partLabel = i => mode.value === "colour" ? "Colour" : labels[i]

  function findMode() {
    if (savedUrl === props.default) return "default"
    return isFromOneColour(saved.value.colours) ? "colour" : "custom"
  }

  async function readSaved(url) {
    try {
      return await readWynemLogo(url)
    } catch (err) {
      console.error(err)
      return { colours: defaultColours }
    }
  }

  watch(avatar, async (value, old) => {
    if (value.colours) return
    if (value === savedUrl) {
      if (value !== ownValue && saved.value) mode.value = findMode()
      return
    }
    savedUrl = value
    if (value === props.default) {
      saved.value = { colours: defaultColours }
      mode.value = "default"
      return
    }
    saved.value = old?.colours ? old : undefined
    const read = await readSaved(value)
    if (savedUrl !== value) return
    saved.value = read
    if (!old?.colours || !mode.value) mode.value = findMode()
  }, { immediate: true })

  function change(changes) {
    const next = Object.assign({}, design.value, changes)
    avatar.value = ownValue = same(next, saved.value) ? savedUrl : next
  }

  async function takeColours(image) {
    let colours
    try {
      colours = await coloursFromPicture(image)
    } catch (err) {
      console.error(err)
      unreadable.value = true
      return
    }
    if (mode.value === "picture" && design.value.image === image) change({ colours })
  }

  function setMode(next) {
    mode.value = next
    unreadable.value = false
    if (next === "default") avatar.value = props.default
    if (next === "colour") change({ colours: coloursFromOne(design.value.colours[0]) })
    if (next === "picture" && design.value.image) takeColours(design.value.image)
  }

  function setColour(i, colour) {
    const colours = design.value.colours.with(i, colour)
    change({ colours: mode.value === "colour" ? coloursFromOne(colours[0]) : colours })
  }

  function setPicture(image) {
    unreadable.value = false
    change({ image: image || undefined })
    if (image && mode.value === "picture") takeColours(image)
  }
</script>

<template>
  <div class="avatar-input" :inert="!design">
    <div class="layout">
      <WynemAvatar class="avatar" :class="{ invalid }" :avatar="avatar" />
      <div class="creator">
        <ChoiceBar label="How the avatar is made" :options="modes" :model-value="mode" @update:model-value="setMode" />
        <Problem v-if="unreadable" class="hint" text="The colours in that picture could not be read. Add it as a file instead." />
        <BotText v-else class="hint" :text="current.hint" />
        <div v-if="mode !== 'default'" class="parts">
          <div v-for="i in current.editable" :key="i">
            <div class="label">{{ partLabel(i) }}</div>
            <ColourInput :aria-label="partLabel(i)" :model-value="design?.colours[i]" :default="defaultColours[i]" @update:model-value="setColour(i, $event)" />
          </div>
          <div class="picture">
            <div class="label">Picture in the middle</div>
            <ImageInput name="Picture in the middle" :field="{ optional: mode !== 'picture' }" :model-value="design?.image" @update:model-value="setPicture" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .avatar-input
    container: avatar / inline-size

    &:has(.control.open)
      position: relative
      z-index: 6

  .layout
    display: flex
    align-items: flex-start
    gap: var(--ui-space-6)

  .avatar
    flex: none
    width: 128px
    height: 128px

    &.invalid
      box-shadow: 0 0 0 2px var(--ui-red)

  .creator
    flex: 1
    min-width: 0

  .creator > .hint
    margin: var(--ui-space-3) 0 0

  .parts
    display: grid
    grid-template-columns: repeat(2, minmax(0, 1fr))
    gap: var(--ui-space-4)
    margin-top: var(--ui-space-4)

  .picture
    grid-column: 1 / -1

  .label
    margin-bottom: var(--ui-space-2)
    color: var(--ui-text-soft)
    font: var(--ui-type-small)
    font-weight: 500

  @container avatar (max-width: 600px)
    .layout
      flex-direction: column
      align-items: stretch

  @container avatar (max-width: 420px)
    .parts
      grid-template-columns: minmax(0, 1fr)
</style>
