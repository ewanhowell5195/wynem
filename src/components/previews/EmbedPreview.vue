<script setup>
  import { computed } from "vue"
  import ButtonRows from "./ButtonRows.vue"
  import EmbedCard from "../discord/EmbedCard.vue"
  import MessageFrame from "../discord/MessageFrame.vue"
  import { isImageUrl, toUrl } from "../../lib/messages.js"

  const props = defineProps({ values: Object, fields: Array })

  const placeholders = computed(() => props.fields.find(field => field.placeholders).placeholders)

  const image = url => isImageUrl(url) ? toUrl(url) : undefined

  const fieldRows = computed(() => {
    const rows = []
    for (const [i, { name, value, inline }] of props.values.fields.entries()) {
      if (!inline || !props.values.fields[i - 1]?.inline || rows.at(-1).length === 3) rows.push([])
      rows.at(-1).push([name, value, inline])
    }
    return rows
  })

  const embed = computed(() => {
    const { title, url, description, colour, author, authorImage, authorUrl, footer, footerImage, timestamp } = props.values
    return {
      title,
      url: url && toUrl(url),
      description,
      colour: colour || undefined,
      author: author ? [author, image(authorImage), authorUrl && toUrl(authorUrl)] : undefined,
      footer: footer ? [footer, image(footerImage)] : undefined,
      timestamp: timestamp && new Date(timestamp).toLocaleString([], { dateStyle: "short", timeStyle: "short" }),
      image: image(props.values.image),
      thumbnail: image(props.values.thumbnail),
      fields: fieldRows.value.length ? fieldRows.value.flat() : undefined,
      fieldRows: fieldRows.value
    }
  })
</script>

<template>
  <MessageFrame :data="{}">
    <EmbedCard :data="embed" untrusted :placeholders="placeholders" />
    <ButtonRows :rows="values.buttons" />
  </MessageFrame>
</template>

<style lang="stylus" scoped>
  .embed-container
    max-width: none
    margin: 0

  :deep(.embed-image)
    max-width: 100%
</style>
