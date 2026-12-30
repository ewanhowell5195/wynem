<script setup>
  import { computed } from "vue"
  import Button from "./Button.vue"
  import Modal from "./Modal.vue"
  import Notice from "./Notice.vue"

  const props = defineProps({ title: String, confirm: String, busy: Boolean, failed: Boolean })
  defineEmits(["confirm"])

  const open = defineModel({ type: Boolean })

  const shown = computed({
    get: () => open.value,
    set: value => open.value = value || props.busy
  })
</script>

<template>
  <Modal v-model="shown" :title="title">
    <slot></slot>
    <Notice v-if="failed" class="failed" type="danger" role="alert">Something went wrong. Please try again.</Notice>
    <template #actions>
      <Button secondary :disabled="busy" @click="open = false">Cancel</Button>
      <Button danger :loading="busy" @click="$emit('confirm')">{{ confirm }}</Button>
    </template>
  </Modal>
</template>

<style lang="stylus" scoped>
  .failed
    margin-top: var(--ui-space-4)
</style>
