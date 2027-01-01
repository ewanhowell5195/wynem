<script setup>
  import Icon from "./Icon.js"
  import OverflowMenu from "./OverflowMenu.vue"

  defineProps({ data: Object })
</script>

<template>
  <OverflowMenu v-if="data.menu" :items="data.menu" />
  <component v-else :is="data.url ? 'a' : 'div'" class="embed-button" :class="[data.style && `embed-button-${data.style}`, { disabled: data.disabled }]" :href="data.url" :target="data.url && '_blank'">
    <img v-if="data.emoji" :src="`/assets/images/emojis/${data.emoji}.webp`" alt="">
    <div v-if="data.label">{{ data.label }}</div>
    <Icon v-if="data.url" name="url" />
    <slot></slot>
  </component>
</template>

<style lang="stylus" scoped>
  .embed-button
    background-color: var(--dc-secondary)
    border: 1px solid var(--dc-border-subtle)
    border-radius: 8px
    display: flex
    align-items: center
    justify-content: center
    padding: 3px 11px
    gap: 4px
    min-width: 60px
    max-width: 100%
    min-height: 32px
    height: 32px
    box-sizing: border-box
    transition: background-color .17s, color .17s
    user-select: none
    cursor: pointer
    font-size: 14px
    font-weight: 500
    line-height: 18px
    color: var(--dc-text)
    text-decoration: none
    white-space: nowrap

    &:hover
      background-color: var(--dc-secondary-hover)

    &:active
      background-color: var(--dc-secondary-active)

    > div
      overflow: hidden
      text-overflow: ellipsis

    > img
      flex: none
      width: 19.25px
      height: 19.25px

    > svg
      flex: none
      width: 16px
      height: 16px
      fill: var(--dc-text)
      margin-left: 4px

    &.disabled
      opacity: .5
      cursor: not-allowed

  .embed-button-blue
    background-color: var(--dc-blurple)
    border-color: var(--dc-border-light)

    &:hover
      background-color: var(--dc-blurple-hover)

    &:active
      background-color: var(--dc-blurple-active)

  .embed-button-green
    background-color: var(--dc-green)
    border-color: var(--dc-border-light)

    &:hover
      background-color: var(--dc-green-hover)

    &:active
      background-color: var(--dc-green-active)

  .embed-button-red
    background-color: var(--dc-red)
    border-color: var(--dc-border-light)

    &:hover
      background-color: var(--dc-red-hover)

    &:active
      background-color: var(--dc-red-active)
</style>
