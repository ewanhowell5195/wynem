<script setup>
  import { computed } from "vue"
  import { data } from "../lib/commands.js"
  import CommandHeading from "./CommandHeading.vue"
  import CommandList from "./CommandList.vue"
  import CommandText from "./CommandText.vue"
  import { contextCommands } from "./names.js"

  const groups = computed(() => [["Members", "user"], ["Messages", "message"]].map(([name, type]) => ({
    name,
    items: Object.entries(data.value.commands).filter(([, command]) => command.context?.type === type).map(([id, command]) => ({ id, title: command.context.name }))
  })))
</script>

<template>
  <div>
    <CommandHeading :title="contextCommands.name"><CommandText text="Right-click a member or a message, then pick a command under **Apps**." /></CommandHeading>
    <section v-for="group in groups" :key="group.name">
      <h2 class="ui-heading">{{ group.name }}</h2>
      <CommandList :items="group.items" />
    </section>
  </div>
</template>

<style lang="stylus" scoped>
  section + section
    margin-top: var(--ui-space-7)

  h2
    margin: 0 0 var(--ui-space-3)
</style>
