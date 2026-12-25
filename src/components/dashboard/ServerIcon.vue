<script setup>
  defineProps({ server: Object, large: Boolean, small: Boolean })

  const initials = name => name.split(/\s+/).map(word => Array.from(word)[0]).join("").slice(0, 3)
</script>

<template>
  <img v-if="server.icon" class="icon" :class="{ large, small }" :src="server.icon" loading="lazy" alt="">
  <div v-else class="icon" :class="{ large, small }">{{ initials(server.name) }}</div>
</template>

<style lang="stylus" scoped>
  .icon
    width: 48px
    height: 48px
    flex-shrink: 0
    border-radius: 10px
    background-color: var(--color-blue-dark)
    display: flex
    align-items: center
    justify-content: center
    font-weight: 700
    overflow: hidden

  .small
    width: 32px
    height: 32px
    border-radius: 8px
    font-size: .75rem

  .large
    width: 80px
    height: 80px
    font-size: 1.6rem
</style>
