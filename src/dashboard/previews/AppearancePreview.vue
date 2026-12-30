<script setup>
  import { computed } from "vue"
  import EmbedCard from "../../discord/EmbedCard.vue"
  import { contrast } from "../../lib/colours.js"
  import WynemAvatar from "../WynemAvatar.vue"
  import MessagePanel from "./MessagePanel.vue"

  const props = defineProps({ values: Object, current: Object })

  const MIN_CONTRAST = 3

  const pageColour = getComputedStyle(document.documentElement).getPropertyValue("--ui-grey-1").trim()

  const avatar = computed(() => props.values["wynemAvatar.avatar"] ?? props.current.avatar)
  const colour = computed(() => props.values["embedColour.colour"] ?? props.current.colour)
  const nameColour = computed(() => colour.value && contrast(colour.value, pageColour) < MIN_CONTRAST ? "var(--ui-text)" : colour.value)
</script>

<template>
  <MessagePanel :data="{ username: current.name, colour: nameColour }">
    <template #avatar><WynemAvatar class="avatar" :avatar="avatar" /></template>
    <EmbedCard :data="{ title: 'Hello!', description: 'This is how I look in this server. The bar down the side is the embed colour.', colour }" />
  </MessagePanel>
</template>

<style lang="stylus" scoped>
  .avatar
    width: 40px
    height: 40px
</style>
