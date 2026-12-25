<script setup>
  defineProps({ server: Object, large: Boolean, small: Boolean })

  const initials = name => name.split(/\s+/).map(word => Array.from(word)[0]).join("").slice(0, 3)
</script>

<template>
  <img v-if="server.icon" class="icon" :class="{ large, small, person: server.id === 'personal' }" :src="server.icon" loading="lazy" alt="">
  <div v-else class="icon letters" :class="{ large, small }">{{ initials(server.name) }}</div>
</template>

<style lang="stylus" scoped>
  .icon
    width: 48px
    height: 48px
    flex-shrink: 0
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M0 50C0 4.6 4.6 0 50 0S100 4.6 100 50 95.4 100 50 100 0 95.4 0 50'/%3E%3C/svg%3E") center / 100% 100%

  .person
    border-radius: 50%
    mask: none

  .letters
    background-color: var(--color-blue-dark)
    display: flex
    align-items: center
    justify-content: center
    font-weight: 700

  .small
    width: 32px
    height: 32px
    font-size: .75rem

  .large
    width: 80px
    height: 80px
    font-size: 1.6rem
</style>
