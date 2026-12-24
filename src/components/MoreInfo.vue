<script setup>
  import { ref, onMounted, onBeforeUnmount } from "vue"
  import Icon from "./Icon.js"
  import DiscordEmbed from "./discord/DiscordEmbed.vue"

  defineProps({ embeds: Array })

  const extra = ref()
  const open = ref(false)
  const maxHeight = ref()

  function toggle() {
    open.value = !open.value
    resize()
  }

  function resize() {
    maxHeight.value = open.value ? `${extra.value.scrollHeight}px` : null
  }

  onMounted(() => addEventListener("resize", resize))
  onBeforeUnmount(() => removeEventListener("resize", resize))
</script>

<template>
  <div class="extra-container">
    <div @click="toggle">
      <div>
        <span>More information</span>
        <Icon name="arrow_right" :class="{ flip: open }" />
      </div>
    </div>
    <div class="extra" ref="extra" :style="{ maxHeight }">
      <DiscordEmbed v-for="embed of embeds" :data="embed" />
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .extra-container
    margin-bottom: 20px
    border-radius: 7.5px
    width: 100%
    box-shadow: var(--box-shadow)
    background-color: var(--color-grey-light)
    overflow: hidden
    font-family: var(--font)

    & > div:first-child
      padding: 5px 20px
      cursor: pointer
      user-select: none
      transition: background-color .15s
      fill: var(--color-text-white)
      font-weight: 700
      border-radius: 7.5px
      height: 30px

      &:hover
        background-color: var(--color-grey-lighter)

      & > div
        display: flex
        justify-content: space-between
        align-items: center
        transition: transform .15s
        filter: drop-shadow(var(--text-shadow))
        height: 100%

        & > svg
          width: 24px
          height: 24px
          transform: rotateZ(90deg)

          &.flip
            transform: rotateZ(-90deg)

      &:active > div
        transform: translateY(3px)

  .extra
    max-height: 0
    transition: max-height .5s
    padding: 0 15px

    :deep(.embed-container)
      margin: initial

    :deep(.reply-container), :deep(.pfp-container), :deep(.name-row)
      display: none

    :deep(.embed)
      background-color: initial
      box-shadow: initial
      border: none
      max-width: initial
</style>
