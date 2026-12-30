<script setup>
  import { computed } from "vue"
  import EmbedCard from "../../discord/EmbedCard.vue"
  import { embedData } from "../../lib/embed.js"
  import ButtonRows from "./ButtonRows.vue"
  import MessagePanel from "./MessagePanel.vue"

  const props = defineProps({ values: Object, fields: Array, embeds: Array })

  const placeholders = computed(() => props.fields.find(field => field.placeholders).placeholders)
  const cards = computed(() => props.embeds ?? [embedData(props.values)])
</script>

<template>
  <MessagePanel>
    <EmbedCard v-for="(embed, i) in cards" :key="i" :data="embed" untrusted :placeholders="placeholders" />
    <ButtonRows :rows="values.buttons ?? []" />
  </MessagePanel>
</template>
