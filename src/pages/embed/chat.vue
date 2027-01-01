<script setup>
  import LiveChat from "../home/chat/LiveChat.vue"
</script>

<template>
  <LiveChat class="embed-chat" fill />
</template>

<style lang="stylus">
  html:has(.embed-chat), .ui:has(.embed-chat)
    background-color: transparent
</style>
