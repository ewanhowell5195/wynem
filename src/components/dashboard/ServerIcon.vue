<script setup>
  defineProps({ server: Object, large: Boolean })

  const initials = name => name.split(/\s+/).map(word => Array.from(word)[0]).join("").slice(0, 3)
</script>

<template>
  <img v-if="server.icon" class="icon" :class="{ large }" :src="server.icon" loading="lazy" alt="">
  <div v-else class="icon" :class="{ large }">{{ initials(server.name) }}</div>
</template>

<style lang="stylus" scoped>
  .icon
    width: 48px
    height: 48px
    flex-shrink: 0
    border-radius: 10px
    background-color: var(--color-grey)
    display: flex
    align-items: center
    justify-content: center
    font-weight: 700
    overflow: hidden

  .large
    width: 80px
    height: 80px
    font-size: 1.6rem
    background-color: var(--color-grey-light)
</style>
