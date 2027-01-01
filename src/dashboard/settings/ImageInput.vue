<script setup>
  import { ref } from "vue"
  import Icon from "../../components/Icon.js"
  import Button from "../../kit/Button.vue"
  import Modal from "../../kit/Modal.vue"
  import { shapeProblem } from "../../lib/images.js"
  import ImagePicker from "../images/ImagePicker.vue"

  defineProps({ field: Object, name: String, invalid: Boolean })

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
    <span v-else class="preview" :class="{ invalid }"><Icon name="image" /></span>
    <Button small secondary @click="choosing = true">{{ image ? "Change" : "Choose" }}</Button>
    <Button v-if="image && field.optional" small secondary danger @click="image = ''">Remove</Button>
    <Modal v-model="choosing" title="Choose an image" wide><ImagePicker label="Image URL" :check="picked => field.maxSize && shapeProblem(picked, field)" @pick="onPick" /></Modal>
  </div>
</template>

<style lang="stylus" scoped>
  .image-input
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: var(--ui-space-2)

  .preview
    flex: none
    display: flex
    align-items: center
    justify-content: center
    width: 72px
    height: 72px
    margin-right: var(--ui-space-2)
    border: 1px solid var(--ui-line-strong)
    border-radius: var(--ui-radius)
    background-color: var(--ui-field)
    object-fit: contain

    &.invalid
      border-color: var(--ui-red)

    svg
      width: 24px
      height: 24px
      fill: var(--ui-text-faint)
</style>
