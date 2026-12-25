<script setup>
  import { ref } from "vue"
  import WynemLogo from "../WynemLogo.vue"
  import BackgroundPicker from "../image/BackgroundPicker.vue"
  import Button from "../ui/Button.vue"
  import ColourInput from "../ui/ColourInput.vue"
  import Modal from "../ui/Modal.vue"
  import ModalButtons from "../ui/ModalButtons.vue"

  const props = defineProps({ avatar: Object })
  const emit = defineEmits(["save", "close"])

  const labels = ["Vertical bars", "Horizontal bars", "Background", "Shadow"]
  const defaults = ["#6C80F6", "#CCCCCC", "#1F1F21", "#000000"]

  const colours = ref((props.avatar?.colours ?? defaults).slice())
  const image = ref(props.avatar?.image)
</script>

<template>
  <Modal title="Wynem's avatar" @close="emit('close')">
    <form @submit.prevent.stop="emit('save', { colours, image })">
      <WynemLogo class="preview" :colours="colours" :image="image" />
      <div class="colours">
        <div v-for="(label, i) of labels" :key="label">
          <div class="label">{{ label }}</div>
          <ColourInput v-model="colours[i]" :default="defaults[i]" />
        </div>
      </div>
      <div class="label">Picture in the middle</div>
      <Button v-if="image" secondary class="remove" @click="image = undefined">Remove picture</Button>
      <BackgroundPicker v-else title="Choose a picture" label="Picture URL" @pick="image = $event.url" />
      <ModalButtons>
        <Button secondary @click="emit('close')">Cancel</Button>
        <Button submit>Done</Button>
      </ModalButtons>
    </form>
  </Modal>
</template>

<style lang="stylus" scoped>
  .preview
    display: block
    width: 180px
    height: 180px
    margin: 0 auto 20px
    border-radius: 50%

  .colours
    display: grid
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr))
    gap: 16px
    margin-bottom: 20px

  .label
    margin-bottom: 6px
    font-weight: 700

  .remove
    box-shadow: none
</style>
