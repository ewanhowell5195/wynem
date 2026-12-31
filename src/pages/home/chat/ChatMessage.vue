<script setup>
  import MessageFrame from "../../../discord/MessageFrame.vue"
  import EmbedCard from "../../../discord/EmbedCard.vue"
  import DiscordComponents from "../../../discord/DiscordComponents.vue"
  import ComponentItems from "../../../discord/ComponentItems.vue"
  import Markdown from "../../../discord/Markdown.vue"
  import TypingDots from "./TypingDots.vue"
  import { members, scammer } from "./members.js"

  defineProps({ entry: Object })

  const placeholders = Object.values(members).map(member => member.name).concat(scammer).map(name => ({ name, mention: "@" }))
</script>

<template>
  <MessageFrame v-if="entry.author" class="entry" :data="{ username: entry.author.name, avatar: entry.author.avatar, nameColour: 'var(--dc-text)', tag: false, time: entry.time }">
    <Markdown class="text" untrusted :text="entry.text" :placeholders="placeholders" />
  </MessageFrame>
  <DiscordComponents v-else-if="entry.components" class="entry" :data="{ topLevel: true, components: entry.components, time: entry.time, command: entry.command, reply: entry.reply }" />
  <MessageFrame v-else class="entry" :class="{ pixelated: entry.pixelated }" :data="{ time: entry.time, command: entry.command, reply: entry.reply }">
    <div v-if="entry.pending" class="pending"><TypingDots /> Wynem is thinking...</div>
    <template v-else>
      <EmbedCard untrusted :data="entry.embed" :placeholders="placeholders" />
      <div v-if="entry.rows" class="rows"><ComponentItems :items="entry.rows" /></div>
    </template>
  </MessageFrame>
</template>

<style lang="stylus" scoped>
  .entry.dc
    max-width: none
    margin-bottom: 0

  .entry :deep(.cv2), .entry :deep(.embed), .rows
    animation: reply .28s ease-out both

  .text
    line-height: 22px
    overflow-wrap: anywhere

  .pending
    display: flex
    align-items: center
    gap: 8px
    line-height: 22px
    color: var(--dc-text-muted)

  .rows
    display: flex
    flex-direction: column
    gap: 8px
    margin-top: 8px

  .entry :deep(.embed-field-row > div)
    flex: 1 1 0

  .pixelated :deep(.embed-image), .pixelated :deep(.embed-thumbnail img)
    image-rendering: pixelated

  @keyframes reply
    from
      opacity: 0
      transform: translateY(8px)

  @media (max-width: 560px)
    .entry :deep(.embed-field-row)
      flex-wrap: wrap

      > div
        flex: 1 1 40%

  @media (prefers-reduced-motion: reduce)
    .entry :deep(.cv2), .entry :deep(.embed), .rows
      animation: none
</style>
