<script setup>
  import Gallery from "./Gallery.vue"
  import Markdown from "./Markdown.vue"
  import MessageFrame from "./MessageFrame.vue"

  defineProps({
    data: Object,
    outline: Boolean
  })
</script>

<template>
  <MessageFrame class="message-container" :data="{ username: data.name, avatar: data.image, nameColour: data.colour, tag: false, time: data.time, reply: data.reply }" :outline="outline">
    <Markdown class="message" :text="data.message" />
    <Gallery v-if="data.attachment" class="attachment" :images="[data.attachment]" />
  </MessageFrame>
</template>

<style lang="stylus" scoped>
  .message-container
    margin-bottom: 17px

  .message
    margin-top: 2px
    color: var(--dc-text)
    line-height: 22px
    overflow-wrap: anywhere

  .attachment
    margin-top: 4px
</style>
