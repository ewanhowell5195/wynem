<script setup>
  import Avatar from "../../kit/Avatar.vue"
  import LinkRow from "../../kit/LinkRow.vue"

  defineProps({ member: Object, to: String, summary: String, date: String })
</script>

<template>
  <LinkRow :to="to" :title="member.name" :subtitle="member.username && `@${member.username}`" :description="member.inServer ? summary : `${summary}, not in this server`" :detail="date">
    <template #start><Avatar :src="member.avatar" /></template>
  </LinkRow>
</template>
