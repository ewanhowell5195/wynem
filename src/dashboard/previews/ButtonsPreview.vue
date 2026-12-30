<script setup>
  import ButtonRows from "./ButtonRows.vue"
  import MessagePanel from "./MessagePanel.vue"

  defineProps({ values: Object, fields: Array })
</script>

<template>
  <MessagePanel><ButtonRows :rows="values.buttons" /></MessagePanel>
</template>
