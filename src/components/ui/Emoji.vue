<script setup>
  import { computed } from "vue"
  import { customEmoji } from "../../lib/choices.js"

  const props = defineProps({ emoji: String })

  const custom = computed(() => customEmoji(props.emoji))
</script>

<template>
  <img v-if="custom" class="emoji" :src="`https://cdn.discordapp.com/emojis/${custom.id}.webp?size=48&animated=true`" :alt="`:${custom.name}:`" loading="lazy">
  <span v-else class="emoji">{{ emoji }}</span>
</template>

<style lang="stylus" scoped>
  .emoji
    flex-shrink: 0
    font-size: 1.25em
    line-height: 1

  img
    width: 1.25em
    height: 1.25em
    object-fit: contain
    vertical-align: middle
</style>
