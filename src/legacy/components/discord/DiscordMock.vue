<script setup>
  import DiscordEmbed from "./DiscordEmbed.vue"
  import DiscordComponents from "./DiscordComponents.vue"
  import DiscordMessage from "./DiscordMessage.vue"
  import DiscordModal from "./DiscordModal.vue"

  defineProps({
    block: Object,
    outline: Boolean
  })
</script>

<template>
  <DiscordEmbed v-if="block.type === 'embed'" :data="block.data" :outline="outline" />
  <DiscordComponents v-else-if="block.type === 'components'" :data="block.data" :outline="outline" />
  <DiscordMessage v-else-if="block.type === 'message'" :data="block.data" :outline="outline" />
  <DiscordModal v-else-if="block.type === 'modal'" :data="block.data" />
</template>
