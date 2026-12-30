<script setup>
  import LinkRow from "../kit/LinkRow.vue"
  import { inviteBot } from "../lib/visits.js"
  import { pathTo } from "./paths.js"
  import ServerIcon from "./ServerIcon.vue"

  defineProps({ server: Object })
</script>

<template>
  <LinkRow card :title="server.name" v-bind="server.invite ? { href: server.invite, linkIcon: 'add', target: '_blank', onClick: inviteBot } : { to: pathTo(server.id) }">
    <template #start><ServerIcon :server="server" /></template>
  </LinkRow>
</template>
