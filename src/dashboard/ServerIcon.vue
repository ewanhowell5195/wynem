<script setup>
  import Avatar from "../kit/Avatar.vue"

  defineProps({ server: Object, small: Boolean })
</script>

<template>
  <Avatar :src="server.icon" :name="server.name" :size="small ? 28 : 40" :squircle="server.id !== 'personal'" />
</template>
