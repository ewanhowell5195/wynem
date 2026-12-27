<script setup>
  import { computed } from "vue"
  import EmbedCard from "../discord/EmbedCard.vue"
  import MessageFrame from "../discord/MessageFrame.vue"
  import Panel from "../ui/Panel.vue"
  import WynemAvatar from "../WynemAvatar.vue"
  import { contrast } from "../../lib/colours.js"

  const props = defineProps({ values: Object, current: Object })

  const MIN_CONTRAST = 3

  const panelColour = getComputedStyle(document.documentElement).getPropertyValue("--color-grey-light").trim()

  const avatar = computed(() => props.values["wynemAvatar.avatar"] ?? props.current.avatar)
  const colour = computed(() => props.values["embedColour.colour"] ?? props.current.colour)
  const nameColour = computed(() => colour.value && contrast(colour.value, panelColour) < MIN_CONTRAST ? "var(--color-text-white)" : colour.value)
</script>

<template>
  <Panel class="preview" aria-label="Preview">
    <MessageFrame :data="{ username: current.name, colour: nameColour }">
      <template #avatar><WynemAvatar class="avatar" :avatar="avatar" /></template>
      <EmbedCard :data="{ title: 'Hello!', description: 'This is how I look in this server. The bar down the side is the embed colour.', colour }" />
    </MessageFrame>
  </Panel>
</template>

<style lang="stylus" scoped>
  .preview
    padding: 20px

  .avatar
    width: 40px
    height: 40px

  .embed-container
    max-width: none
    margin: 0
</style>
