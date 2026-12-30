<script setup>
  import Icon from "../../../components/Icon.js"
  import Link from "../../../components/Link.vue"
  import CommandList from "../../../discord/CommandList.vue"
  import ContextMenu from "../../../discord/ContextMenu.vue"
  import SectionHead from "../SectionHead.vue"
  import ChatInput from "../chat/ChatInput.vue"
  import ChatMessage from "../chat/ChatMessage.vue"
  import { members, scammer } from "../chat/members.js"

  const { ewan, lianecx } = members
  const time = "14:32"
  const warning = `e!warn {{${scammer}}} Spamming`

  const commands = [
    { name: "imagefilter index", description: "Limit an image's colour palette to a provided amount" },
    { name: "imagefilter invert", description: "Invert an image's colours", optional: 2, active: true },
    { name: "imagefilter blurs motion", description: "Add motion blur to an image" },
    { name: "imagefilter brightness", description: "Change the brightness of an image" }
  ]

  const messages = [
    { author: ewan, text: warning, time },
    {
      reply: { image: ewan.avatar, name: ewan.name, message: `e!warn @${scammer} Spamming` },
      time,
      embed: {
        author: ["Member warned", "/assets/images/icons/warning_red.webp"],
        description: `{{${scammer}}} has been warned`,
        fields: [["Reason", "Spamming"], ["Total warnings", "1"]]
      }
    }
  ]

  const foreign = { author: lianecx, text: "Bonjour tout le monde, bienvenue sur le serveur !", time }

  const messageMenu = [
    { items: [{ icon: "reply", label: "Reply" }, { icon: "forward", label: "Forward" }, { icon: "thread", label: "Create Thread" }] },
    {
      items: [
        { icon: "pin", label: "Pin Message" },
        { icon: "bookmark", label: "Bookmark Message" },
        { icon: "apps", label: "Apps", end: "caret_right", active: true },
        { icon: "unread", label: "Mark Unread" }
      ]
    }
  ]

  const appMenu = [
    {
      title: "Frequently Used Commands",
      items: ["Translate Message", "Quote Message", "Resize Image"].map((label, index) => ({ app: true, label, end: "send", active: !index }))
    }
  ]
</script>

<template>
  <section class="home-section">
    <div class="frame-column">
      <SectionHead label="Commands" title="Three ways to run a command" text="Use whichever you prefer. Most commands work as both a slash command and a prefix command." />
      <div class="ways">
        <article class="way ui-level-2">
          <div class="stage" aria-hidden="true">
            <CommandList title="Commands matching /imagefilter in" :commands="commands" />
            <ChatInput channel="general" :input="{ command: '/imagefilter in', options: [] }" />
          </div>
          <div class="text">
            <h3 class="ui-subheading">Slash commands</h3>
            <p>Type a slash and Discord lists Wynem's commands and their options as you type.</p>
            <Link class="more" to="/commands/slash">View slash commands<Icon name="arrow_right" /></Link>
          </div>
        </article>
        <article class="way ui-level-2">
          <div class="stage" aria-hidden="true">
            <div class="messages"><ChatMessage v-for="(entry, index) in messages" :key="index" :entry="entry" /></div>
            <ChatInput channel="general" />
          </div>
          <div class="text">
            <h3 class="ui-subheading">Prefix commands</h3>
            <p>Start a message with the prefix, then the command name. A server can change the prefix.</p>
            <Link class="more" to="/commands/prefix">View prefix commands<Icon name="arrow_right" /></Link>
          </div>
        </article>
        <article class="way ui-level-2">
          <div class="stage" aria-hidden="true">
            <div class="right-click">
              <div class="picked"><ChatMessage :entry="foreign" /></div>
              <div class="menus">
                <ContextMenu :groups="messageMenu" />
                <ContextMenu class="app-menu" search="Search commands" :groups="appMenu" />
              </div>
            </div>
          </div>
          <div class="text">
            <h3 class="ui-subheading">Right-click commands</h3>
            <p>Right-click a member or a message, then pick a command under Apps.</p>
            <Link class="more" to="/commands/context">View right-click commands<Icon name="arrow_right" /></Link>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style lang="stylus" scoped>
  .ways
    display: grid
    grid-template-columns: repeat(3, minmax(0, 1fr))
    gap: var(--ui-space-4)

  .way
    display: flex
    flex-direction: column
    padding: var(--ui-space-3)
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-surface)

  .stage
    position: relative
    display: flex
    flex: none
    flex-direction: column
    justify-content: flex-end
    height: 384px
    border-radius: var(--ui-radius)
    background-color: var(--ui-grey-1)
    overflow: hidden
    pointer-events: none
    user-select: none

  .command-list
    position: relative
    z-index: 1
    margin: 0 8px -18px

  .stage :deep(.chat-input)
    padding: 0 8px 8px

  .messages
    display: flex
    flex-direction: column
    gap: 16px
    padding: 0 16px

  .right-click
    margin: auto 0
    zoom: .76

  .picked
    padding: 4px 16px
    background-color: var(--ui-grey-3)

  .menus
    display: flex
    align-items: flex-start
    justify-content: center
    margin-top: 8px

  .app-menu
    margin: 172px 0 0 -4px

  .text
    display: flex
    flex: 1
    flex-direction: column
    align-items: flex-start
    padding: var(--ui-space-5) var(--ui-space-3) var(--ui-space-3)

    h3
      margin: 0 0 var(--ui-space-2)

    p
      flex: 1
      margin: 0 0 var(--ui-space-4)
      color: var(--ui-text-muted)

  .more
    display: inline-flex
    align-items: center
    gap: var(--ui-space-2)
    color: var(--ui-blue-text)
    font: var(--ui-type-strong)
    text-decoration: none
    user-select: none

    &:hover
      text-decoration: underline

    svg
      width: 16px
      height: 16px
      fill: currentColor

  @media (max-width: 1220px)
    .ways
      grid-template-columns: minmax(0, 1fr)

    .way
      display: grid
      grid-template-columns: 392px minmax(0, 1fr)
      align-items: center

    .text
      padding: var(--ui-space-3) var(--ui-space-6)

  @media (max-width: 760px)
    .way
      grid-template-columns: minmax(0, 1fr)

    .text
      padding: var(--ui-space-5) var(--ui-space-3) var(--ui-space-3)
</style>
