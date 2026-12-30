<script setup>
  import ConfirmModal from "../../kit/ConfirmModal.vue"

  defineProps({ name: String, item: String, busy: Boolean, failed: Boolean })
  const emit = defineEmits(["confirm"])

  const open = defineModel({ type: Boolean })
</script>

<template>
  <ConfirmModal v-model="open" :title="`Remove ${name}?`" confirm="Remove" :busy="busy" :failed="failed" @confirm="emit('confirm')">This {{ item }} will be gone for good. This cannot be undone.</ConfirmModal>
</template>
