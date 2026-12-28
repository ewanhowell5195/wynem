<script setup>
  import { ref } from "vue"
  import Icon from "../Icon.js"
  import DiscordButton from "./DiscordButton.vue"
  import { onClickOutside } from "../../lib/outside.js"

  defineProps({ items: Array })

  const container = ref()
  const open = ref(false)

  onClickOutside(container, () => open.value = false)
</script>

<template>
  <div class="overflow-container" ref="container">
    <DiscordButton :data="{}" :class="{ active: open }" @click="open = !open"><Icon name="dots" /></DiscordButton>
    <div v-show="open" class="overflow-menu" @click="open = false">
      <component v-for="item of items" :is="item.url ? 'a' : 'div'" :class="{ 'overflow-red': item.style === 'red' }" :href="item.url" :target="item.url && '_blank'">
        <img v-if="item.emoji" :src="`/assets/images/emojis/${item.emoji}.webp`">
        <div class="overflow-label">
          <div>{{ item.label }}</div>
          <div v-if="item.description" class="overflow-description">{{ item.description }}</div>
        </div>
        <Icon v-if="item.url" name="arrow_up_right" />
      </component>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .overflow-container
    position: relative

    > .embed-button
      min-width: 0
      width: 32px
      padding: 0

      &.active
        background-color: var(--dc-secondary-hover)

      > svg
        width: 16px
        height: 16px
        margin: 0
        fill: var(--color-text-white)

  .overflow-menu
    position: absolute
    top: calc(100% + 8px)
    left: 0
    z-index: 2
    padding: 8px
    box-sizing: border-box
    background-color: var(--dc-popout)
    border: 1px solid var(--dc-border)
    border-radius: 8px
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.24)
    user-select: none

    > *
      display: flex
      align-items: center
      padding: 8px
      border-radius: 2px
      font-size: 14px
      font-weight: 500
      line-height: 18px
      color: var(--color-text-white)
      text-decoration: none
      white-space: nowrap
      cursor: pointer

      &:hover
        background-color: var(--dc-secondary)

    img
      width: 20px
      height: 20px
      margin-right: 8px

    svg
      width: 20px
      height: 20px
      margin-left: 8px
      fill: var(--dc-text-soft)

    .overflow-red
      color: var(--dc-required)

  .overflow-label
    flex: 1

  .overflow-description
    margin-top: 2px
    font-size: 12px
    font-weight: 400
    line-height: 16px
    color: var(--dc-text-muted)
</style>
