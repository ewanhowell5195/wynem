<script setup>
  import { computed } from "vue"
  import ButtonRows from "./ButtonRows.vue"
  import EmbedCard from "../discord/EmbedCard.vue"
  import MessageFrame from "../discord/MessageFrame.vue"
  import { embedData } from "../../lib/embed.js"

  const props = defineProps({ values: Object, fields: Array, embeds: Array })

  const placeholders = computed(() => props.fields.find(field => field.placeholders).placeholders)
  const cards = computed(() => props.embeds ?? [embedData(props.values)])
</script>

<template>
  <MessageFrame :data="{}">
    <EmbedCard v-for="(embed, i) of cards" :key="i" :data="embed" untrusted :placeholders="placeholders" />
    <ButtonRows :rows="values.buttons ?? []" />
  </MessageFrame>
</template>

<style lang="stylus" scoped>
  .embed-container
    max-width: none
    margin: 0

  .embed + .embed
    margin-top: 4px

  :deep(.embed-image)
    max-width: 100%
</style>
