<script setup>
  import { ref, computed, watch } from "vue"
  import ImageInput from "./ImageInput.vue"
  import WynemAvatar from "../WynemAvatar.vue"
  import ChoiceBar from "../ui/ChoiceBar.vue"
  import ColourInput from "../ui/ColourInput.vue"
  import { same } from "../../lib/fields.js"
  import { defaultColours, readWynemLogo, coloursFromOne, coloursFromPicture, isFromOneColour } from "../../lib/wynemLogo.js"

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
        <div class="hint" :class="{ problem: unreadable }">{{ unreadable ? "That picture's colours couldn't be read. Add it as a file instead." : current.hint }}</div>
        <div v-if="mode !== 'default'" class="parts">
          <div v-for="i of current.editable" :key="i">
            <div class="label">{{ partLabel(i) }}</div>
            <ColourInput :model-value="design?.colours[i]" :default="defaultColours[i]" @update:model-value="setColour(i, $event)" />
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

  .layout
    display: flex
    align-items: flex-start
    gap: 32px

  .avatar
    width: 160px
    height: 160px
    flex-shrink: 0

    &.invalid
      box-shadow: 0 0 0 2px var(--dc-required)

  .creator
    flex: 1
    min-width: 0

  .hint
    margin: 10px 0 16px
    color: var(--dc-text-muted)

    &.problem
      color: var(--dc-required)

  .parts
    display: grid
    grid-template-columns: repeat(2, minmax(0, 1fr))
    gap: 16px

  .picture
    grid-column: 1 / -1

  .label
    margin-bottom: 6px
    font-weight: 700

  @container avatar (max-width: 660px)
    .layout
      flex-direction: column
      align-items: stretch

    .avatar
      align-self: center

  @container avatar (max-width: 460px)
    .parts
      grid-template-columns: minmax(0, 1fr)

    .creator :deep(.bar)
      display: grid
      grid-template-columns: repeat(2, 1fr)

      button
        padding-inline: 4px
</style>
