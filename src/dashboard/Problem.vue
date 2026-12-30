<script setup>
  import BotText from "./BotText.vue"

  defineProps({ text: String })
</script>

<template>
  <BotText class="problem" role="alert" :text="text" />
</template>

<style lang="stylus" scoped>
  .bot-text.problem
    margin-top: var(--ui-space-2)
    color: var(--ui-red-text)
</style>
