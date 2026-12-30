<script setup>
  import DiscordButton from "../../discord/DiscordButton.vue"
  import { toUrl } from "../../lib/messages.js"

  defineProps({ rows: Array })
</script>

<template>
  <div v-for="(row, y) in rows" :key="y" class="row">
    <DiscordButton v-for="(button, x) in row" :key="x" :data="{ label: button.label, url: toUrl(button.url) }" />
  </div>
</template>

<style lang="stylus" scoped>
  .row
    display: flex
    flex-wrap: wrap
    gap: 8px
    max-width: 100%
    margin-top: 8px

  .embed-button
    max-width: 100%

    :deep(div)
      min-width: 0
      overflow: hidden
      text-overflow: ellipsis
</style>
