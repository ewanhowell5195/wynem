<script setup>
  import { ref } from "vue"
  import Icon from "../Icon.js"
  import BotText from "../settings/BotText.vue"
  import Button from "../ui/Button.vue"
  import TextInput from "../ui/TextInput.vue"
  import { pickFile, pickUrl } from "../../lib/images.js"

  const props = defineProps({ title: { type: String, default: "Choose a background image" }, label: { type: String, default: "Background image URL" }, check: Function })
  const emit = defineEmits(["pick"])

  const file = ref()
  const url = ref("")
  const busy = ref(false)
  const problem = ref()
  const hovering = ref(false)

  async function pick(choice) {
    busy.value = true
    problem.value = null
    const result = await choice
    busy.value = false
    const error = result.error ?? props.check?.(result)
    if (error) problem.value = error
    else emit("pick", result)
  }

  function onFiles(files) {
    if (files.length && !busy.value) pick(pickFile(files[0]))
  }

  function onDrop(e) {
    hovering.value = false
    onFiles(e.dataTransfer.files)
  }

  function onChoose(e) {
    onFiles(e.target.files)
    e.target.value = ""
  }

  function onUrl() {
    if (url.value.trim() && !busy.value) pick(pickUrl(url.value.trim()))
  }
</script>

<template>
  <div class="picker">
    <button type="button" class="drop" :class="{ hovering }" :disabled="busy" @click="file.click()" @dragover.prevent="hovering = true" @dragleave="hovering = false" @drop.prevent="onDrop">
      <Icon name="upload" />
      <span class="title">{{ busy ? "Opening…" : title }}</span>
      <span class="hint">Or drop one here. Up to 8 MB and 4096x4096.</span>
    </button>
    <input ref="file" type="file" accept="image/*" hidden @change="onChoose">
    <div class="url">
      <TextInput v-model="url" placeholder="Or paste an image URL" :aria-label="label" @keydown.enter.prevent="onUrl" />
      <Button :disabled="busy || !url.trim()" @click="onUrl">Use URL</Button>
    </div>
    <BotText v-if="problem" class="problem" role="alert" :text="problem" />
  </div>
</template>

<style lang="stylus" scoped>
  .drop
    display: flex
    flex-direction: column
    align-items: center
    gap: 6px
    width: 100%
    padding: 32px 20px
    border: 2px dashed var(--color-secondary)
    border-radius: 8px
    background-color: var(--color-grey)
    color: inherit
    font: inherit
    cursor: pointer
    user-select: none
    transition: border-color .15s

    &:hover, &.hovering
      border-color: var(--color-blue)

    &:disabled
      opacity: .6
      cursor: default

    svg
      width: 40px
      height: 40px
      fill: var(--dc-text-soft)

    > *
      pointer-events: none

  .title
    font-size: 1.1rem
    font-weight: 700

  .hint
    font-size: .9rem
    color: var(--dc-text-muted)

  .url
    display: flex
    gap: 12px
    margin-top: 12px

    :deep(.input)
      min-width: 0

    .button
      flex-shrink: 0
      min-width: 100px
      box-shadow: none

  .problem
    margin-top: 12px
    color: var(--dc-required)
</style>
