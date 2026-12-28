<script setup>
  import { ref, nextTick } from "vue"
  import Icon from "../Icon.js"
  import DiscordButton from "./DiscordButton.vue"
  import { onClickOutside } from "../../lib/outside.js"

  defineProps({ items: Array })

  const container = ref()
  const menu = ref()
  const open = ref(false)
  const above = ref(false)

  async function toggle() {
    open.value = !open.value
    if (!open.value) return
    above.value = false
    await nextTick()
    const button = container.value.getBoundingClientRect()
    const height = menu.value.offsetHeight + 8
    above.value = button.bottom + height > window.innerHeight && button.top - height > 0
  }

  onClickOutside(container, () => open.value = false)
</script>

<template>
  <div class="overflow-container" ref="container">
    <DiscordButton :data="{}" @click="toggle"><Icon name="dots" /></DiscordButton>
    <div v-show="open" ref="menu" class="overflow-menu" :class="{ above }" @click="open = false">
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
      transition: background-color .05s ease-in

      &:hover
        transition: background-color .15s ease-out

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
    min-width: 144px
    max-width: 320px
    padding: 8px
    box-sizing: border-box
    background-color: var(--dc-menu)
    border: 1px solid var(--dc-border)
    border-radius: 8px
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.24)
    user-select: none
    animation: overflow-fade .08s ease-out

    &.above
      top: auto
      bottom: calc(100% + 8px)

    > *
      display: flex
      align-items: center
      padding: 8px
      border-radius: 2px
      font-size: 14px
      font-weight: 500
      line-height: 18px
      color: var(--dc-text-soft)
      text-decoration: none
      white-space: nowrap
      cursor: pointer

      &:hover
        border-radius: 4px
        background-color: var(--dc-secondary)
        color: var(--color-text-white)

        .overflow-description
          color: var(--dc-text-soft)

    img
      width: 20px
      height: 20px
      margin-right: 8px

    svg
      width: 20px
      height: 20px
      margin-left: 8px
      fill: currentColor

    .overflow-red
      color: var(--dc-required)

      &:hover
        background-color: rgba(210, 45, 57, .08)
        color: var(--dc-required)

      .overflow-label
        color: inherit

  .overflow-label
    flex: 1
    min-width: 0
    color: var(--color-text-white)

    > div
      overflow: hidden
      text-overflow: ellipsis

  @keyframes overflow-fade
    from
      opacity: 0

  .overflow-description
    margin-top: 2px
    font-size: 12px
    font-weight: 400
    line-height: 16px
    color: var(--dc-text-muted)
</style>
