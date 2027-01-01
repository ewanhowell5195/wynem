<script setup>
  import { ref, watch, nextTick, onMounted, onUnmounted } from "vue"
  import ChatMessage from "./ChatMessage.vue"
  import ChatRow from "./ChatRow.vue"
  import ChatInput from "./ChatInput.vue"
  import { members } from "./members.js"

  const props = defineProps({ channel: String, chat: Object, fill: Boolean })

  const channels = ["welcome", "announcements", "general", props.channel, "minecraft", "off-topic"]
  const online = Object.values(members).concat({ name: "Wynem", avatar: "/assets/images/logo/logo.webp", app: true })

  const list = ref()
  const content = ref()
  let pinned = true
  let observer

  function toEnd() {
    list.value.scrollTop = 0
  }

  function onScroll({ target }) {
    pinned = target.scrollTop > -48
  }

  watch(() => props.chat.messages[props.chat.messages.length - 1]?.id, async () => {
    if (!pinned) return
    await nextTick()
    toEnd()
  })

  onMounted(() => {
    observer = new ResizeObserver(() => pinned && toEnd())
    observer.observe(content.value)
    observer.observe(list.value)
    toEnd()
  })

  onUnmounted(() => observer.disconnect())
</script>

<template>
  <div class="chat-window ui-level-1" :class="{ fill }">
    <div class="channels" aria-hidden="true">
      <strong>Your server</strong>
      <ul>
        <li v-for="name in channels" :key="name" :class="{ current: name === channel }"><span>#</span>{{ name }}</li>
      </ul>
    </div>
    <div class="main">
      <header>
        <span aria-hidden="true">#</span>
        <strong>{{ channel }}</strong>
      </header>
      <div ref="list" class="list" role="group" :aria-label="`Messages in ${channel}`" :tabindex="fill ? undefined : 0" @scroll.passive="onScroll">
        <div ref="content" class="content">
          <ChatRow v-for="entry in chat.messages" :key="entry.id" :settled="entry.settled"><ChatMessage :entry="entry" /></ChatRow>
        </div>
      </div>
      <ChatInput :channel="channel" :input="chat.input" :typing="chat.typing" />
    </div>
    <div class="members" aria-hidden="true">
      <span class="count">Online, {{ online.length }}</span>
      <ul>
        <li v-for="member in online" :key="member.name">
          <span class="avatar"><img :src="member.avatar" alt=""></span>
          <span class="name">{{ member.name }}</span>
          <span v-if="member.app" class="app">APP</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .chat-window
    display: grid
    grid-template-columns: 232px minmax(0, 1fr) 232px
    height: 680px
    border: 1px solid var(--ui-line-strong)
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-surface)
    overflow: hidden

  .channels, .members
    background-color: var(--ui-grey-2)
    color: var(--ui-text-muted)
    font: 500 16px/20px var(--ui-font)
    user-select: none

    ul
      display: flex
      flex-direction: column
      gap: 2px
      margin: 0
      padding: 0
      list-style: none

  .channels
    border-right: 1px solid var(--ui-line)

    strong
      display: flex
      align-items: center
      height: 48px
      padding: 0 16px
      border-bottom: 1px solid var(--ui-line)
      color: var(--ui-text)
      font-weight: 600

    ul
      padding: 16px 8px

    li
      display: flex
      gap: 8px
      padding: 6px 8px
      border-radius: 4px

    li span
      width: 16px
      color: var(--ui-text-faint)
      text-align: center

    .current
      background-color: var(--ui-grey-4)
      color: var(--ui-text)

  .members
    padding: 20px 8px
    border-left: 1px solid var(--ui-line)

    .count
      display: block
      padding: 0 8px 8px
      font-size: 14px

    li
      display: flex
      align-items: center
      gap: 12px
      padding: 5px 8px

  .avatar
    position: relative
    flex: none

    img
      display: block
      width: 32px
      height: 32px
      border-radius: 50%

    &::after
      content: ""
      position: absolute
      right: -3px
      bottom: -3px
      width: 16px
      height: 16px
      border: 3px solid var(--ui-grey-2)
      border-radius: 50%
      background-color: #43A25A
      box-sizing: border-box

  .name
    color: var(--ui-text-soft)

  .app
    margin-left: -6px
    padding: 0 4px
    border-radius: 4px
    background-color: var(--ui-blue)
    color: var(--ui-on-colour)
    font: 600 12px/15px var(--ui-font)

  .main
    display: flex
    flex-direction: column
    min-width: 0
    min-height: 0

  header
    display: flex
    flex: none
    align-items: center
    gap: 8px
    height: 48px
    padding: 0 16px
    border-bottom: 1px solid var(--ui-line)
    user-select: none

    span
      color: var(--ui-text-faint)
      font: 500 24px/1 var(--ui-font)

    strong
      font: 600 16px/20px var(--ui-font)

  .list
    display: flex
    flex: 1
    flex-direction: column-reverse
    min-height: 0
    padding: 16px 16px 8px
    overflow-x: hidden
    overflow-y: auto

    &:focus-visible
      outline: none
      box-shadow: inset 0 0 0 2px var(--ui-blue-ring)

  .content
    display: flex
    flex: none
    flex-direction: column

  @media (max-width: 1160px)
    .chat-window
      grid-template-columns: 232px minmax(0, 1fr)

    .members
      display: none

  @media (max-width: 820px)
    .chat-window
      grid-template-columns: minmax(0, 1fr)
      height: 600px

    .channels
      display: none

  .fill
    height: 100vh
    box-sizing: border-box

    .list
      overflow: hidden

  @media (max-width: 560px)
    header
      padding: 0 12px

    .list
      padding: 14px 10px 8px
</style>
