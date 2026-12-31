<script setup>
  import "./tokens.styl"
  import EasyTooltip from "easy-tooltips-vue"
  import Icon from "./Icon.js"
  import Markdown from "./Markdown.vue"

  defineProps({
    data: Object,
    outline: Boolean
  })
</script>

<template>
  <div class="dc embed-container" :class="{ userless: data.userless }">
    <div v-if="data.reply" class="reply-container">
      <img :src="data.reply.image">
      <div :style="{ color: data.reply.colour }">{{ data.reply.name }}</div>
      <Markdown :text="data.reply.message" />
    </div>
    <div v-else-if="data.command" class="reply-container">
      <img :src="data.command.image">
      <div :style="{ color: data.command.colour }">{{ data.command.user }}</div>
      <span>used</span>
      <EasyTooltip :disabled="data.command.context" tooltip-class="command-tooltip">
        <span class="command-name"><Icon name="apps" />{{ data.command.name }}</span>
        <template #tooltip>
          <div>/{{ data.command.name }}<template v-for="[name, value] in data.command.options" :key="name">{{ ` ${name}: ` }}<span>{{ value }}</span></template></div>
        </template>
      </EasyTooltip>
    </div>
    <div>
      <div class="pfp-container">
        <slot name="avatar"><img :class="{ outline }" :src="data.avatar ?? '/assets/images/logo/logo.webp'"></slot>
      </div>
      <div class="embed-content">
        <div class="name-row">
          <div class="name" :style="{ color: data.nameColour }">{{ data.username ?? "Wynem" }}</div>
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
  @import "./message.styl"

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
    font-family: var(--ui-font-code)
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
      flex: none
      width: 16px
      height: 16px
      border-radius: 50%

    div:nth-child(3)
      min-width: 0
      overflow: hidden
      white-space: nowrap
      text-overflow: ellipsis

    div:nth-child(2)
      flex: none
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
        color: var(--dc-text)

    span
      color: var(--dc-text-soft)
      white-space: nowrap

    .command-name
      mention()
      min-width: 0
      overflow: hidden
      text-overflow: ellipsis
      line-height: 18px

      svg
        width: 10px
        height: 10px
        margin-right: 3px
        fill: currentColor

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
      box-shadow: 0 0 0 2px var(--ui-grey-4)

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
    color: var(--dc-blurple)
    font-weight: 500
    cursor: pointer

    &:hover
      text-decoration: underline

  .tag
    background-color: var(--dc-blurple)
    display: inline-flex
    fill: var(--dc-text)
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
      color: var(--dc-text)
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
    message-text()

  .userless
    margin-top: -24px

    .pfp-container
      opacity: 0
      pointer-events: none

    .name-row
      display: none
</style>

<style lang="stylus">
  .command-tooltip
    --easy-tooltip-background-color: var(--dc-popout)
    --easy-tooltip-border-color: var(--dc-border)
    --easy-tooltip-text-color: var(--dc-text)
    --easy-tooltip-border-radius: 5px
    --easy-tooltip-padding: 8px 12px
    --easy-tooltip-max-width: 350px
    --easy-tooltip-distance: 8px
    --easy-tooltip-arrow-size: 10px 5px
    font: 400 16px/20px var(--ui-font)

    .easy-tooltip-bg
      filter: drop-shadow(var(--dc-shadow-tooltip))

    .easy-tooltip-text
      text-align: left
      overflow-wrap: anywhere

    span
      color: var(--dc-text-strong)
</style>
