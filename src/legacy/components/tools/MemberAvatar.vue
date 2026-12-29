<script setup>
  import Icon from "../Icon.js"

  defineProps({ member: Object, large: Boolean })
</script>

<template>
  <img v-if="member.avatar" class="avatar" :class="{ large }" :src="member.avatar" loading="lazy" alt="">
  <span v-else class="avatar none" :class="{ large }"><Icon name="person" /></span>
</template>

<style lang="stylus" scoped>
  .avatar
    flex-shrink: 0
    width: 40px
    height: 40px
    border-radius: 50%

  .large
    width: 72px
    height: 72px

  .none
    display: flex
    align-items: center
    justify-content: center
    background-color: var(--color-inset, var(--color-grey))

    svg
      width: 50%
      height: 50%
      fill: var(--dc-text-faint)
</style>
