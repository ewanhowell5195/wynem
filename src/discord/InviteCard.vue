<script setup>
  import DiscordButton from "./DiscordButton.vue"
  import Icon from "./Icon.js"

  defineProps({ data: Object })
</script>

<template>
  <article class="invite">
    <div class="banner" :style="data.banner && { backgroundImage: `url(${data.banner})` }"></div>
    <img class="icon" :src="data.icon" alt="">
    <div class="name">{{ data.name }}<Icon v-if="data.community" name="community" /></div>
    <div class="members">
      <span class="online">{{ data.online }} Online</span>
      <span>{{ data.members }} Members</span>
    </div>
    <div>Est. {{ data.established }}</div>
    <p v-if="data.description">{{ data.description }}</p>
    <DiscordButton :data="{ label: 'Join', style: 'green' }" />
  </article>
</template>

<style lang="stylus" scoped>
  .invite
    box-sizing: border-box
    display: flex
    flex-direction: column
    width: 302px
    max-width: 100%
    margin-top: 2px
    padding: 0 16px 16px
    overflow: hidden
    font-size: 14px
    line-height: 18px
    color: var(--dc-text-soft)
    background-color: var(--dc-surface)
    border: 1px solid var(--dc-border)
    border-radius: 16px

  .banner
    height: 72px
    margin: 0 -16px
    background: var(--dc-secondary) center / cover

  .icon
    width: 64px
    height: 64px
    margin: -34px 0 8px
    background-color: var(--dc-surface)
    border: 3px solid var(--dc-surface)
    border-radius: 30%

  .name
    display: flex
    align-items: center
    gap: 4px
    font-size: 16px
    font-weight: 600
    line-height: 21px
    color: var(--dc-text)

    svg
      flex: none
      width: 18px
      height: 18px

  .members
    display: flex
    flex-wrap: wrap
    gap: 0 8px

    span
      display: flex
      align-items: center
      gap: 4px

      &::before
        content: ""
        width: 8px
        height: 8px
        background-color: var(--dc-text-faint)
        border-radius: 50%

    .online::before
      background-color: var(--ui-green)

  p
    margin: 8px 0 0

  .embed-button
    margin-top: 16px
</style>
