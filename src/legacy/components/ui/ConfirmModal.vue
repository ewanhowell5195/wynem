<script setup>
  import Button from "./Button.vue"
  import Modal from "./Modal.vue"
  import ModalButtons from "./ModalButtons.vue"

  defineProps({ title: String, confirm: String, failed: Boolean, busy: Boolean })
  const emit = defineEmits(["close", "confirm"])
</script>

<template>
  <Modal :title="title" dismissable @close="emit('close')">
    <slot />
    <p v-if="failed" class="failed" role="alert">Something went wrong. Please try again.</p>
    <ModalButtons>
      <Button secondary :disabled="busy" @click="emit('close')">Cancel</Button>
      <Button danger :disabled="busy" @click="emit('confirm')">{{ confirm }}</Button>
    </ModalButtons>
  </Modal>
</template>

<style lang="stylus" scoped>
  .failed
    margin: 16px 0 0
    color: var(--dc-required)
</style>
