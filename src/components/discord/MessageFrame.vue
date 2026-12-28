<script setup>
  import Icon from "../Icon.js"
  import Markdown from "./Markdown.vue"

  defineProps({
    data: Object,
    outline: Boolean
  })
</script>

<template>
  <div class="embed-container" :class="{ userless: data.userless }">
    <div v-if="data.reply" class="reply-container">
      <img :src="data.reply.image">
      <div :style="{ color: data.reply.colour }">{{ data.reply.name }}</div>
      <Markdown :text="data.reply.message" />
    </div>
    <div>
      <div class="pfp-container">
        <slot name="avatar"><img :class="{ outline }" :src="data.avatar ?? '/assets/images/logo/logo.webp'"></slot>
      </div>
      <div class="embed-content">
        <div class="name-row">
          <div class="name" :style="{ color: data.colour }">{{ data.username ?? "Wynem" }}</div>
          <div v-if="data.tag !== false" class="tag">
            <Icon v-if="!data.tag" name="check-bold" />
            <div>{{ data.tag ?? "APP" }}</div>
          </div>
          <div class="msg-timestamp">{{ data.time ?? "12:34" }}</div>
        </div>
        <Markdown v-if="data.content" class="text-content" :text="data.content" />
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .embed-container
    max-width: calc(100vw - 80px)
    margin-bottom: 24px
    font-size: 16px
    color: var(--dc-text)

    > div:last-child
      display: flex
      gap: 16px

  .embed-container :deep(code:not(.codeblock code))
    padding: 0 .2em
    margin: -.2em 0
    font-family: var(--font-code)
    font-size: .85em
    border-radius: 4px
    border: 1px solid var(--dc-border-strong)
    background-color: var(--dc-code-bg)

  .reply-container
    display: flex
    gap: 4px
    align-items: center
    font-size: 14px
    margin: 0 0 4px 60px
    user-select: none

    img
      width: 16px
      height: 16px
      border-radius: 50%

    div:nth-child(2)
      position: relative
      font-weight: 500
      opacity: .8

      &::before
        content: ""
        border-left: 2px solid var(--dc-quote-bar)
        border-top-left-radius: 6px
        border-top: 2px solid var(--dc-quote-bar)
        width: 33px
        height: 12px
        position: absolute
        transform: translate(calc(-100% - 24px), 6px)

      &:hover
        text-decoration: underline

    div:last-child
      color: var(--dc-text-soft)

      &:hover
        color: var(--color-text-white)

  .pfp-container > img
    width: 40px
    height: 40px
    border-radius: 50%
    cursor: pointer
    user-select: none

    &:hover
      filter: drop-shadow(0px 4px 4px #00000028)

    &:active
      transform: translateY(1px)

    &.outline
      border: 2px solid #2B2B2E

  .embed-content
    display: flex
    flex-direction: column
    align-items: flex-start
    width: 100%
    min-width: 0

  .name-row
    display: flex
    gap: 4px
    align-items: center
    line-height: 22px

  .name
    color: var(--color-blue)
    font-weight: 500
    cursor: pointer

    &:hover
      text-decoration: underline

  .tag
    background-color: var(--dc-blurple)
    display: inline-flex
    fill: var(--color-text-white)
    align-items: center
    padding: 0 4.4px
    border-radius: 4px
    height: 15px
    user-select: none

    > svg
      width: 16px
      height: 16px
      margin: -.32px 0 0 -3.2px

    > div
      color: var(--color-text-white)
      font-size: 12.8px
      line-height: 15px
      font-weight: 600
      text-transform: uppercase

  .msg-timestamp
    margin-left: 4px
    font-size: 12px
    font-weight: 500
    color: var(--dc-text-faint)
    user-select: none

  .text-content
    margin-top: 0
    line-height: 22px
    white-space: pre-wrap
    overflow-wrap: anywhere

    :deep(.emoji)
      width: 22px
      height: 22px

  .userless
    margin-top: -44px

    .pfp-container
      opacity: 0
      pointer-events: none

    .name-row
      display: none
</style>
