<script setup>
  import { bot } from "./bot.js"
</script>

<template>
  <div class="bot-status">
    <i :class="{ offline: !bot.online }"></i>
    <strong>{{ bot.online ? "Online" : "Offline" }}</strong>
    <span v-if="bot.servers">{{ bot.servers }} servers</span>
    <span v-if="bot.ping">{{ bot.ping }} ms</span>
  </div>
</template>

<style lang="stylus" scoped>
  .bot-status
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: var(--ui-space-2) var(--ui-space-3)
    font: var(--ui-type-small)
    color: var(--ui-text-muted)

  i
    width: 8px
    height: 8px
    border-radius: 50%
    background-color: var(--ui-green)

    &.offline
      background-color: var(--ui-red)

  strong
    margin-left: calc(var(--ui-space-1) * -1)
    color: var(--ui-text)
    font-weight: 600
</style>
