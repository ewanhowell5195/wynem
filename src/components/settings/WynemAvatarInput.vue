<script setup>
  import { ref, computed, watch } from "vue"
  import ImageInput from "./ImageInput.vue"
  import WynemAvatar from "../WynemAvatar.vue"
  import Button from "../ui/Button.vue"
  import ColourInput from "../ui/ColourInput.vue"
  import { same } from "../../lib/fields.js"
  import { defaultColours, readWynemLogo } from "../../lib/wynemLogo.js"

  const props = defineProps({ default: String, invalid: Boolean })

  const avatar = defineModel()

  const labels = ["Vertical bars", "Horizontal bars", "Background", "Shadow"]

  const saved = ref()
  let savedUrl

  const design = computed(() => avatar.value.colours ? avatar.value : saved.value)

  async function readSaved(url) {
    try {
      return await readWynemLogo(url)
    } catch (err) {
      console.error(err)
      return { colours: defaultColours }
    }
  }

  watch(avatar, async (value, old) => {
    if (value.colours || value === savedUrl) return
    savedUrl = value
    if (value === props.default) {
      saved.value = { colours: defaultColours }
      return
    }
    saved.value = old?.colours ? old : undefined
    const read = await readSaved(value)
    if (savedUrl === value) saved.value = read
  }, { immediate: true })

  function change(changes) {
    const next = Object.assign({}, design.value, changes)
    avatar.value = same(next, saved.value) ? savedUrl : next
  }
</script>

<template>
  <div class="avatar-input" :inert="!design">
    <div class="current">
      <WynemAvatar class="avatar" :class="{ invalid }" :avatar="avatar" />
      <Button secondary :disabled="avatar === $props.default" @click="avatar = $props.default">Use default</Button>
    </div>
    <div class="parts">
      <div v-for="(label, i) of labels" :key="label">
        <div class="label">{{ label }}</div>
        <ColourInput :model-value="design?.colours[i]" :default="defaultColours[i]" @update:model-value="change({ colours: design.colours.with(i, $event) })" />
      </div>
      <div class="picture">
        <div class="label">Picture in the middle</div>
        <ImageInput name="Picture in the middle" :field="{ optional: true }" :model-value="design?.image" @update:model-value="change({ image: $event || undefined })" />
      </div>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .avatar-input
    display: flex
    align-items: flex-start
    gap: 32px

  .current
    display: flex
    flex-direction: column
    align-items: center
    gap: 16px

    .button
      min-width: 0
      box-shadow: none

  .avatar
    width: 160px
    height: 160px

    &.invalid
      box-shadow: 0 0 0 2px var(--dc-required)

  .parts
    flex: 1
    min-width: 0
    display: grid
    grid-template-columns: repeat(2, minmax(0, 1fr))
    gap: 16px

  .picture
    grid-column: 1 / -1

  .label
    margin-bottom: 6px
    font-weight: 700

  @container dashboard (max-width: 560px)
    .avatar-input
      flex-direction: column
      align-items: stretch

  @container dashboard (max-width: 420px)
    .parts
      grid-template-columns: minmax(0, 1fr)
</style>
