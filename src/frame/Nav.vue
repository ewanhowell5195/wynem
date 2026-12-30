<script setup>
  import { ref, watch, onMounted, onBeforeUnmount } from "vue"
  import Icon from "../components/Icon.js"
  import Link from "../components/Link.vue"
  import { fading } from "../lib/crossfade.js"
  import { links, main, isCurrent } from "./links.js"
  import FrameLink from "./FrameLink.vue"
  import Account from "./Account.vue"
  import Burger from "./Burger.vue"

  defineProps({ current: String, open: Boolean })
  defineEmits(["menu"])

  const scrolled = ref(false)
  const bar = ref()
  let held

  function onScroll() {
    scrolled.value = scrollY > 8
  }

  watch(fading, isFading => {
    if (isFading) held = bar.value.querySelector("a:hover")
    held?.toggleAttribute("data-held", isFading)
  }, { flush: "sync" })

  onMounted(() => {
    onScroll()
    addEventListener("scroll", onScroll, { passive: true })
  })

  onBeforeUnmount(() => removeEventListener("scroll", onScroll))
</script>

<template>
  <header ref="bar" class="nav" :class="{ blue: !scrolled }">
    <div class="frame-column">
      <Link class="brand" to="/">
        <span class="logo">
          <img src="/assets/images/logo/logo.webp" alt="">
          <Icon name="wynem" />
        </span>
        <span class="name">Wynem</span>
      </Link>
      <nav class="links">
        <FrameLink v-for="link in main" :key="link.label" :link="link" :class="{ on: isCurrent(link, current) }">{{ link.label }}</FrameLink>
      </nav>
      <div class="spacer"></div>
      <FrameLink class="discord" :link="links.discord"><Icon name="discord" />Discord server</FrameLink>
      <FrameLink class="invite" :link="links.invite"><Icon name="invite" />Invite Wynem</FrameLink>
      <Account />
      <Burger :open="open" @click="$emit('menu')" />
    </div>
  </header>
</template>

<style lang="stylus" scoped>
  .nav
    --nav-text: var(--ui-text-muted)
    --nav-text-on: var(--ui-text)
    --nav-hover: var(--ui-field)
    --nav-round: var(--ui-button)
    --nav-round-hover: var(--ui-button-hover)
    --nav-round-text: var(--ui-text-soft)
    position: sticky
    top: 0
    z-index: 30
    border-bottom: 1px solid var(--ui-line)
    background-color: var(--ui-grey-1)
    transition: background-color .2s, border-color .2s

    .frame-column
      display: flex
      align-items: center
      gap: var(--ui-space-1)
      height: 56px
      padding-right: unquote("max(var(--frame-pad), 56px - max(0px, (100% - var(--frame-width) - var(--frame-pad) * 2) / 2))")

  .blue
    --nav-text: #FFF
    --nav-text-on: #FFF
    --nav-hover: rgba(255, 255, 255, .18)
    --nav-round: rgba(255, 255, 255, .16)
    --nav-round-hover: rgba(255, 255, 255, .26)
    --nav-round-text: #FFF
    border-bottom-color: transparent
    background-color: var(--ui-blue)

  .brand
    display: flex
    align-items: center
    gap: var(--ui-space-3)
    margin-right: var(--ui-space-4)
    color: var(--nav-text-on)
    font: var(--ui-type-subheading)
    letter-spacing: -.01em
    text-decoration: none
    user-select: none

  .name
    position: relative
    display: flex
    align-items: center
    height: 34px

    &::after
      content: ""
      position: absolute
      left: 0
      right: 0
      bottom: 3px
      height: 2px
      border-radius: 1px
      background-color: var(--nav-text-on)
      transform: scaleX(0)
      transform-origin: right
      transition: transform .2s ease

  .brand:is(:hover, [data-held]) .name::after
    transform: scaleX(1)
    transform-origin: left

  .logo
    position: relative
    width: 28px
    height: 28px

    > *
      position: absolute
      inset: 0
      width: 28px
      height: 28px
      transition: opacity .2s

    img
      border-radius: var(--ui-radius)
      opacity: 0

  .blue .logo
    img
      opacity: 1

    svg
      opacity: 0

  .links
    display: flex
    align-items: center
    gap: 2px

  .links > a, .discord
    position: relative
    display: flex
    align-items: center
    gap: var(--ui-space-2)
    height: 34px
    padding: 0 var(--ui-space-3)
    color: var(--nav-text)
    font: var(--ui-type-body)
    font-weight: 600
    white-space: nowrap
    text-decoration: none
    user-select: none
    transition: color var(--ui-speed)

    &::after
      content: ""
      position: absolute
      left: 12px
      right: 12px
      bottom: 3px
      height: 2px
      border-radius: 1px
      background-color: var(--nav-text-on)
      transform: scaleX(0)
      transform-origin: right
      transition: transform .2s ease

    &:hover, &.on, &[data-held]
      color: var(--nav-text-on)

      &::after
        transform: scaleX(1)
        transform-origin: left

  .discord svg
    width: 16px
    height: 16px
    fill: currentColor

  .spacer
    flex: 1

  .invite
    display: flex
    align-items: center
    gap: var(--ui-space-2)
    height: 34px
    margin: 0 var(--ui-space-2)
    padding: 0 var(--ui-space-4) 0 var(--ui-space-3)
    border-radius: var(--ui-radius)
    background-color: var(--ui-blue)
    color: var(--ui-on-colour)
    font: var(--ui-type-strong)
    font-size: 13px
    white-space: nowrap
    text-decoration: none
    user-select: none
    transition: background-color var(--ui-speed), color var(--ui-speed), box-shadow .2s

    &:hover
      background-color: var(--ui-blue-hover)

    &:active
      background-color: var(--ui-blue-active)

    svg
      width: 16px
      height: 16px
      fill: currentColor

  .blue .invite
    background-color: #FFF
    color: var(--ui-blue-active)

    &:hover
      background-color: #FFF
      box-shadow: 0 0 18px rgba(255, 255, 255, .65)

    &:active
      background-color: rgba(255, 255, 255, .85)

  .nav .burger
    --burger-hover: var(--nav-hover)
    position: absolute
    top: 8px
    right: 8px
    color: var(--nav-text-on)

  @media (max-width: 900px)
    .discord
      display: none

  @media (max-width: 767px)
    .links, .account
      display: none

    .invite
      margin-right: 0
</style>
