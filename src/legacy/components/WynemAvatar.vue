<script setup>
  import WynemLogo from "./WynemLogo.vue"

  defineProps({ avatar: [String, Object] })
</script>

<template>
  <WynemLogo v-if="avatar.colours" class="avatar" :colours="avatar.colours" :image="avatar.image" />
  <img v-else class="avatar" :src="avatar" alt="Wynem's avatar">
</template>

<style lang="stylus" scoped>
  .avatar
    display: block
    border-radius: 50%
</style>
