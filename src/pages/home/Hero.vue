<script setup>
  import Icon from "../../components/Icon.js"
  import Button from "../../kit/Button.vue"
  import { inviteBot } from "../../lib/visits.js"
  import { bot } from "../../frame/bot.js"
  import { links } from "../../frame/links.js"
  import LogoGrid from "./LogoGrid.vue"
</script>

<template>
  <section class="hero">
    <LogoGrid />
    <div class="frame-column">
      <Icon class="logo" name="wynem-trimmed" />
      <div class="intro">
        <h1 class="ui-display"><span class="line">A bot that does <span class="almost"><span>(almost)</span><svg viewBox="0 0 24 16" aria-hidden="true"><path d="M2 2Q9.5 4 12 14Q14.5 4 22 2" /></svg></span></span> everything</h1>
        <p class="ui-large">Wynem is a multipurpose Discord bot, covering moderation, image editing, Minecraft, games, and a lot more!</p>
        <div class="buttons">
          <Button icon="invite" :href="links.invite.href" target="_blank" @click="inviteBot">Invite Wynem</Button>
          <Button secondary to="/features">View features</Button>
        </div>
        <p class="servers" :class="{ shown: bot.servers }"><i></i>Online in <strong>{{ bot.servers }}</strong> servers</p>
      </div>
    </div>
  </section>
</template>

<style lang="stylus" scoped>
  .hero
    position: relative
    overflow: hidden
    padding: var(--ui-space-12) 0
    background: linear-gradient(180deg, var(--ui-blue-tint), transparent)

  .logo-grid
    opacity: .08
    mask-image: linear-gradient(to right, #000, rgba(0, 0, 0, .14) 32%, rgba(0, 0, 0, .14) 68%, #000), linear-gradient(to bottom, #000 60%, transparent)
    mask-composite: intersect

  .frame-column
    position: relative
    display: flex
    align-items: center
    justify-content: center
    gap: var(--ui-space-8) var(--ui-space-9)

  .logo
    flex: none
    width: 208px
    height: 208px
    margin-bottom: var(--ui-space-8)
    filter: drop-shadow(0 10px 5px rgba(0, 0, 0, .5))

  .intro
    display: flex
    flex-direction: column
    align-items: flex-start

  h1
    margin: 0

  .ui-large
    max-width: 560px
    margin: var(--ui-space-5) 0 var(--ui-space-7)
    color: var(--ui-text-soft)

  .line
    white-space: nowrap

  .almost
    position: relative
    display: inline-block
    width: .2em
    height: .72em
    color: var(--ui-blue-text)
    transform: rotate(-5deg)
    transform-origin: 50% .1em

    span
      position: absolute
      left: 50%
      bottom: calc(100% + .34em)
      font-size: .42em
      font-weight: 600
      line-height: 1
      letter-spacing: 0
      white-space: nowrap
      transform: translateX(-50%)

    svg
      position: absolute
      left: 50%
      top: -.09em
      width: .33em
      height: .22em
      fill: none
      stroke: currentColor
      stroke-width: 3
      stroke-linecap: round
      stroke-linejoin: round
      transform: translateX(-50%)

  .buttons
    display: flex
    flex-wrap: wrap
    gap: var(--ui-space-3)

  .servers
    display: flex
    align-items: center
    gap: var(--ui-space-1)
    margin: var(--ui-space-6) 0 0
    font: var(--ui-type-small)
    color: var(--ui-text-muted)
    opacity: 0
    transition: opacity .2s

    &.shown
      opacity: 1

    i
      width: 8px
      height: 8px
      margin-right: var(--ui-space-1)
      border-radius: 50%
      background-color: var(--ui-green)

    strong
      color: var(--ui-text)
      font-weight: 600

  @media (max-width: 1000px)
    .logo
      width: 160px
      height: 160px

  @media (max-width: 900px)
    .hero
      padding: var(--ui-space-10) 0
      text-align: center

    .frame-column
      flex-direction: column

    .logo
      width: unquote("min(192px, 40vw)")
      height: unquote("min(192px, 40vw)")
      margin-bottom: 0

    .intro
      align-items: center

    .buttons
      justify-content: center
</style>
