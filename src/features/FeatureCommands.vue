<script setup>
  import CommandList from "../commands/CommandList.vue"
  import Button from "../kit/Button.vue"
  import { data } from "../lib/commands.js"

  defineProps({ commands: Array, to: String })
</script>

<template>
  <section class="feature-commands">
    <h2 class="ui-title">Commands</h2>
    <CommandList v-if="data" columns :items="commands.map(id => ({ id }))" />
    <Button secondary :to="to">View all commands</Button>
  </section>
</template>

<style lang="stylus" scoped>
  .feature-commands
    display: flex
    flex-direction: column
    align-items: flex-start
    gap: var(--ui-space-5)

  h2
    margin: 0

  .command-list
    width: 100%
</style>
