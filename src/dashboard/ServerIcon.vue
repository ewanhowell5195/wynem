<script setup>
  import Avatar from "../kit/Avatar.vue"

  defineProps({ server: Object, small: Boolean, round: Boolean })
</script>

<template>
  <Avatar :src="server.icon" :name="server.name" :size="small ? 28 : 40" :squircle="!round && server.id !== 'personal'" />
</template>
