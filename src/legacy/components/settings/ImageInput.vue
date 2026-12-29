<script setup>
  import { ref } from "vue"
  import BackgroundPicker from "../image/BackgroundPicker.vue"
  import Button from "../ui/Button.vue"
  import Modal from "../ui/Modal.vue"
  import { shapeProblem } from "../../lib/images.js"

  const props = defineProps({ field: Object, name: String, invalid: Boolean })

  const image = defineModel({ type: String })

  const choosing = ref(false)

  function onPick({ url }) {
    image.value = url
    choosing.value = false
  }
</script>

<template>
  <div class="image-input">
    <img v-if="image" class="preview" :class="{ invalid }" :src="image" :alt="name" referrerpolicy="no-referrer">
    <div v-else class="preview" :class="{ invalid }">None</div>
    <div class="buttons">
      <Button @click="choosing = true">{{ image ? "Change" : "Choose" }}</Button>
      <Button v-if="image && field.optional" secondary @click="image = ''">Remove</Button>
    </div>
    <Modal v-if="choosing" title="Choose an image" @close="choosing = false">
      <BackgroundPicker title="Choose an image" label="Image URL" :check="picked => field.maxSize && shapeProblem(picked, field)" @pick="onPick" />
    </Modal>
  </div>
</template>

<style lang="stylus" scoped>
  .image-input
    display: flex
    align-items: center
    justify-content: var(--control-justify)
    gap: 16px

  .preview
    flex-shrink: 0
    display: flex
    align-items: center
    justify-content: center
    width: 96px
    height: 96px
    border-radius: 8px
    background-color: var(--color-inset, var(--color-grey))
    color: var(--dc-text-faint)
    object-fit: contain
    user-select: none

    &.invalid
      box-shadow: 0 0 0 2px var(--dc-required)

  .buttons
    display: flex
    flex-wrap: wrap
    gap: 8px

    .button
      min-width: 0
      box-shadow: none
</style>
