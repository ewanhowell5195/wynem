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
  @import "../../discord/message.styl"

  .row
    button-row()
</style>
