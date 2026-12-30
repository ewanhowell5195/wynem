<script setup>
  import { computed } from "vue"
  import { useRoute } from "vue-router"
  import Icon from "../components/Icon.js"
  import { user, signInUrl } from "../lib/account.js"
  import { bot } from "./bot.js"
  import { links, main, extras, isCurrent } from "./links.js"
  import { leave, signOutFailed } from "./session.js"
  import FrameLink from "./FrameLink.vue"
  import Burger from "./Burger.vue"

  defineProps({ current: String, open: Boolean })
  const emit = defineEmits(["close"])

  const route = useRoute()

  const session = computed(() => user.value ? { label: "Sign out", icon: "door", action: leave } : { label: "Log in", icon: "door", href: signInUrl(route.path) })
  const groups = computed(() => [[links.home].concat(main), [links.invite, links.discord, session.value], extras])

  async function pick(link) {
    if (!link.action || await link.action()) emit("close")
  }
</script>

<template>
  <div class="menu" :class="{ open }">
    <div class="backdrop" @click="$emit('close')"></div>
    <aside class="drawer ui-level-2" :inert="!open">
      <div class="top">
        <div class="brand"><Icon name="wynem-trimmed" /><span>Wynem</span></div>
        <Burger :open="open" label="Close menu" @click="$emit('close')" />
      </div>
      <nav>
        <div v-for="(group, index) in groups" :key="index" class="group">
          <FrameLink v-for="link in group" :key="link.label" :link="link" :class="{ on: link === links.home ? current === '/' : isCurrent(link, current) }" @click="pick(link)"><Icon :name="link.icon" /><span>{{ link.label }}</span><Icon v-if="link.outside" class="outside" name="arrow_up_right" /></FrameLink>
        </div>
        <p v-if="signOutFailed" class="problem">Couldn't sign you out. Please try again.</p>
      </nav>
      <div class="status">
        <i :class="{ offline: !bot.online }"></i>
        <strong>{{ bot.online ? "Online" : "Offline" }}</strong>
        <span v-if="bot.servers">{{ bot.servers }} servers</span>
        <span v-if="bot.ping">{{ bot.ping }} ms</span>
      </div>
    </aside>
  </div>
</template>

<style lang="stylus" scoped>
  .menu
    position: fixed
    inset: 0
    z-index: 31
    visibility: hidden
    transition: visibility 0s .2s

    &.open
      visibility: visible
      transition-delay: 0s

  .backdrop
    position: absolute
    inset: 0
    background-color: rgba(0, 0, 0, .55)
    opacity: 0
    transition: opacity .2s

  .open .backdrop
    opacity: 1

  .drawer
    position: absolute
    top: 0
    right: 0
    bottom: 0
    display: flex
    flex-direction: column
    width: unquote("min(320px, 100% - 48px)")
    border-left: 1px solid var(--ui-line)
    background-color: var(--ui-surface)
    box-shadow: var(--ui-shadow-raised)
    transform: translateX(100%)
    transition: transform .2s

  .open .drawer
    transform: none

  .top
    display: flex
    align-items: center
    justify-content: space-between
    flex: none
    height: 56px
    padding: 0 var(--ui-space-2) 0 var(--ui-space-6)
    border-bottom: 1px solid var(--ui-line)
    color: var(--ui-text)

  .brand
    display: flex
    align-items: center
    gap: var(--ui-space-3)
    font: var(--ui-type-subheading)
    letter-spacing: -.01em
    user-select: none

    svg
      width: 18px
      height: 18px

  nav
    flex: 1
    overflow-y: auto
    padding: var(--ui-space-1) var(--ui-space-3)

  .group
    display: flex
    flex-direction: column
    gap: 2px
    padding: var(--ui-space-2) 0

    & + &
      border-top: 1px solid var(--ui-line)

    a, button
      display: flex
      align-items: center
      gap: var(--ui-space-3)
      height: 40px
      padding: 0 var(--ui-space-3)
      border: none
      border-radius: var(--ui-radius)
      background: none
      color: var(--ui-text-soft)
      font: var(--ui-type-body)
      font-weight: 500
      text-align: left
      text-decoration: none
      user-select: none
      cursor: pointer

      &:hover, &.on
        background-color: var(--ui-field)
        color: var(--ui-text)

      span
        flex: 1

      svg
        flex: none
        width: 18px
        height: 18px
        fill: currentColor

      .outside
        width: 14px
        height: 14px
        fill: var(--ui-text-faint)

  .problem
    margin: 0 var(--ui-space-3) var(--ui-space-2)
    font: var(--ui-type-small)
    color: var(--ui-red-text)

  .status
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: var(--ui-space-2) var(--ui-space-3)
    padding: var(--ui-space-4) var(--ui-space-6)
    border-top: 1px solid var(--ui-line)
    font: var(--ui-type-small)
    color: var(--ui-text-muted)

    i
      width: 8px
      height: 8px
      border-radius: 50%
      background-color: var(--ui-green)

      &.offline
        background-color: var(--ui-red)

    strong
      margin-left: calc(var(--ui-space-1) * -1)
      color: var(--ui-text)
      font-weight: 600
</style>
