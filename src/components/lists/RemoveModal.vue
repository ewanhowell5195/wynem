<script setup>
  import ConfirmModal from "../ui/ConfirmModal.vue"

  defineProps({ name: String, item: String, busy: Boolean, failed: Boolean })
  const emit = defineEmits(["confirm", "close"])
</script>

<template>
  <ConfirmModal :title="`Remove ${name}?`" confirm="Remove" :busy="busy" :failed="failed" @confirm="emit('confirm')" @close="emit('close')">
    This {{ item }} will be gone for good. This can't be undone.
  </ConfirmModal>
</template>
