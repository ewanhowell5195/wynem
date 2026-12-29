<script setup>
  import { computed } from "vue"
  import MessageFrame from "../discord/MessageFrame.vue"
  import Markdown from "../discord/Markdown.vue"
  import { findMedia } from "../../lib/messages.js"

  const props = defineProps({ values: Object, fields: Array })

  const placeholders = computed(() => props.fields.find(field => field.id === "text").placeholders)
  const media = computed(() => findMedia(props.values.text))
  const onlyMedia = computed(() => media.value.length === 1 && media.value[0].url === props.values.text.trim())
</script>

<template>
  <MessageFrame :data="{}">
    <Markdown v-if="!onlyMedia" class="text" untrusted :text="values.text" :placeholders="placeholders" />
    <component :is="image ? 'img' : 'video'" v-for="{ url, image } of media" :key="url" class="media" :src="url" :controls="image ? null : true" alt="" />
  </MessageFrame>
</template>

<style lang="stylus" scoped>
  .embed-container
    max-width: none
    margin: 0

  .text
    max-width: 100%
    line-height: 22px
    white-space: pre-wrap
    overflow-wrap: anywhere

    :deep(.emoji)
      width: 22px
      height: 22px

  .media
    max-width: 100%
    max-height: 350px
    margin-top: 4px
    border-radius: 8px
</style>
