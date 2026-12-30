<script setup>
  import Icon from "../../../discord/Icon.js"
  import TypingDots from "./TypingDots.vue"

  defineProps({ channel: String, input: Object, typing: String })
</script>

<template>
  <div class="chat-input" aria-hidden="true">
    <div class="typing"><template v-if="typing"><TypingDots /><span><b>{{ typing }}</b> is typing...</span></template></div>
    <div class="box">
      <span class="plus"><Icon name="plus" /></span>
      <span v-if="!input" class="placeholder">Message #{{ channel }}</span>
      <span v-else class="typed">
        <span class="command">{{ input.command }}<i v-if="!input.options.length" class="caret"></i></span>
        <span v-for="(option, index) in input.options" :key="option.name" class="option"><b>{{ option.name }}</b><span>{{ option.value }}<i v-if="index === input.options.length - 1" class="caret"></i></span></span>
      </span>
      <span class="end"><Icon name="apps" /></span>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .chat-input
    flex: none
    padding: 0 16px 16px
    color: var(--ui-text)
    font: 400 16px/22px var(--ui-font)
    user-select: none

  .box
    display: flex
    align-items: center
    gap: 26px
    min-height: 58px
    padding: 6px 17px
    border: 1px solid var(--ui-line)
    border-radius: 8px
    background-color: var(--ui-field)
    box-sizing: border-box

  .plus, .end
    display: flex
    flex: none
    color: var(--ui-text-muted)

    svg
      width: 20px
      height: 20px
      fill: currentColor

  .end
    margin-left: auto

  .placeholder
    color: var(--ui-text-faint)
    white-space: nowrap
    overflow: hidden
    text-overflow: ellipsis

  .typed
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: 6px
    min-width: 0

  .option
    display: flex
    min-width: 0
    border-radius: 4px
    background-color: var(--ui-grey-5)
    overflow: hidden
    animation: option .2s ease-out

    b, span
      padding: 3px 8px

    b
      flex: none
      background-color: var(--ui-grey-7)
      font-weight: 500

    span
      min-width: 0
      overflow-wrap: anywhere

  .caret
    display: inline-block
    width: 1px
    height: 20px
    margin-left: 1px
    vertical-align: middle
    background-color: currentColor
    animation: blink 1s steps(1) infinite

  .typing
    display: flex
    align-items: center
    gap: 20px
    height: 24px
    padding-left: 20px
    color: var(--ui-text-soft)
    font: 500 12px/16px var(--ui-font)

    b
      color: var(--ui-text)
      font-weight: 600

  @keyframes option
    from
      opacity: 0
      transform: scale(.96)

  @keyframes blink
    50%
      opacity: 0

  @media (max-width: 560px)
    .chat-input
      padding: 0 10px 10px

    .box
      gap: 14px
      min-height: 48px
      padding: 6px 12px

    .chat-input, .typed
      font-size: 14px
</style>
