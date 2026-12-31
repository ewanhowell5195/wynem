<script setup>
  import Button from "../kit/Button.vue"
  import NoAccess from "./NoAccess.vue"
  import { root } from "./paths.js"

  defineProps({ server: Object, path: String })
</script>

<template>
  <div class="server-no-access">
    <NoAccess v-if="server" :title="`Wynem is not in ${server.name}`">
      Add Wynem to the server to manage it here.
      <template #actions>
        <Button icon="add" :href="server.invite" target="_blank">Add Wynem</Button>
        <Button secondary :to="root + path">Choose another server</Button>
      </template>
    </NoAccess>
    <NoAccess v-else title="You cannot manage this server">
      You are not in this server, or you do not have permission to change any of Wynem's settings in it.
      <template #actions><Button :to="root + path">Choose another server</Button></template>
    </NoAccess>
  </div>
</template>

<style lang="stylus" scoped>
  .server-no-access
    display: flex
    align-items: center
    justify-content: center
    min-height: calc(100vh - var(--frame-nav))
</style>
