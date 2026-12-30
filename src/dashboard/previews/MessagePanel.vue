<script setup>
  import MessageFrame from "../../discord/MessageFrame.vue"

  defineProps({ data: { type: Object, default: () => ({}) } })
</script>

<template>
  <MessageFrame class="message" role="group" aria-label="Preview" :data="data">
    <template v-if="$slots.avatar" #avatar><slot name="avatar"></slot></template>
    <slot></slot>
  </MessageFrame>
</template>

<style lang="stylus" scoped>
  .message
    max-width: none
    margin: 0

    :deep(.embed-image)
      max-width: 100%
</style>
