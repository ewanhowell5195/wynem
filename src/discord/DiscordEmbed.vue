<script setup>
  import { computed } from "vue"
  import MessageFrame from "./MessageFrame.vue"
  import EmbedCard from "./EmbedCard.vue"
  import InviteCard from "./InviteCard.vue"
  import DiscordButton from "./DiscordButton.vue"
  import DiscordSelect from "./DiscordSelect.vue"

  const props = defineProps({
    data: Object,
    outline: Boolean
  })

  const embeds = computed(() => [props.data].concat(props.data.embeds ?? []))
  const selects = computed(() => props.data.selects ?? (props.data.select ? [props.data.select] : []))
</script>

<template>
  <MessageFrame :data="data" :outline="outline">
    <InviteCard v-if="data.invite" :data="data.invite" />
    <EmbedCard v-for="embed of embeds" :data="embed" />
    <div v-if="selects.length" class="embed-selects">
      <DiscordSelect v-for="select of selects" :data="select" />
    </div>
    <div v-if="data.buttons" class="embed-buttons">
      <DiscordButton v-for="button of data.buttons" :data="button" />
    </div>
  </MessageFrame>
</template>

<style lang="stylus" scoped>
  @import "./message.styl"

  .embed-selects
    display: flex
    flex-direction: column
    width: 400px
    max-width: 100%

  .embed-buttons
    button-row()
</style>
