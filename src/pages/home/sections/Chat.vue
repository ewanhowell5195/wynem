<script setup>
  import Button from "../../../kit/Button.vue"
  import SectionHead from "../SectionHead.vue"
  import LiveChat from "../chat/LiveChat.vue"
</script>

<template>
  <section class="home-section">
    <div class="frame-column">
      <div class="top">
        <SectionHead title="See it in a server" text="Run commands from the slash command menu, or type them in chat with a prefix." />
        <Button to="/commands">View commands</Button>
      </div>
      <LiveChat />
    </div>
  </section>
</template>

<style lang="stylus" scoped>
  .top
    display: flex
    flex-wrap: wrap
    align-items: flex-end
    justify-content: space-between
    gap: var(--ui-space-5) var(--ui-space-7)
    margin-bottom: var(--ui-space-7)

    .section-head
      margin-bottom: 0
</style>
