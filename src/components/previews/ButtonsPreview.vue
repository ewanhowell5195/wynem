<script setup>
  import ButtonRows from "./ButtonRows.vue"
  import MessageFrame from "../discord/MessageFrame.vue"

  defineProps({ values: Object, fields: Array })
</script>

<template>
  <MessageFrame :data="{}">
    <ButtonRows :rows="values.buttons" />
  </MessageFrame>
</template>

<style lang="stylus" scoped>
  .embed-container
    max-width: none
    margin: 0
</style>
