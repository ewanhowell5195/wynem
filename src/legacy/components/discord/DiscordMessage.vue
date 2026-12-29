<script setup>
  import MessageFrame from "./MessageFrame.vue"

  defineProps({
    data: Object,
    outline: Boolean
  })
</script>

<template>
  <MessageFrame class="message-container" :data="{ username: data.name, avatar: data.image, colour: data.colour, tag: false, time: data.time, reply: data.reply }" :outline="outline">
    <div class="message">{{ data.message }}</div>
  </MessageFrame>
</template>

<style lang="stylus" scoped>
  .message-container
    margin-bottom: 17px

  .message
    margin-top: 2px
    color: var(--dc-text)
    line-height: 22px
</style>
