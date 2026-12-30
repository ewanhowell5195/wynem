<script setup>
  import Icon from "../components/Icon.js"
  import { bot } from "./bot.js"
  import { links, main, socials } from "./links.js"
  import FrameLink from "./FrameLink.vue"

  const legal = [links.donate, links.contact, links.privacy, links.terms]
  const columns = [
    { title: "Wynem", links: main.concat(links.invite, links.discord) },
    { title: "About", links: [links.developer].concat(legal) }
  ]

  const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="frame-column">
      <div class="top">
        <div class="about">
          <div class="brand"><Icon name="wynem-trimmed" /><span>Wynem</span></div>
          <p>A bot that does (almost) everything.</p>
          <div class="status">
            <i :class="{ offline: !bot.online }"></i>
            <strong>{{ bot.online ? "Online" : "Offline" }}</strong>
            <span v-if="bot.servers">{{ bot.servers }} servers</span>
            <span v-if="bot.ping">{{ bot.ping }} ms</span>
          </div>
        </div>
        <div v-for="column in columns" :key="column.title" class="column">
          <h2>{{ column.title }}</h2>
          <FrameLink v-for="link in column.links" :key="link.label" :link="link">{{ link.label }}</FrameLink>
        </div>
      </div>
      <div class="row bottom">
        <span class="copyright">© {{ year }} <FrameLink :link="links.developer">Ewan Howell</FrameLink></span>
        <div class="spacer"></div>
        <FrameLink v-for="link in socials" :key="link.label" class="social" :link="link" :aria-label="link.label" :title="link.label"><Icon :name="link.icon" /></FrameLink>
      </div>
    </div>
  </footer>
</template>

<style lang="stylus" scoped>
  .footer
    margin-top: var(--ui-space-10)
    border-top: 1px solid var(--ui-line)

  a
    color: var(--ui-text-muted)
    text-decoration: none
    user-select: none
    transition: color var(--ui-speed)

    &:hover
      color: var(--ui-text)

  .top
    display: grid
    grid-template-columns: minmax(0, 1.6fr) repeat(2, minmax(0, 1fr))
    gap: var(--ui-space-8) var(--ui-space-7)
    padding: var(--ui-space-8) 0 var(--ui-space-8)

  .about p
    margin: var(--ui-space-3) 0 var(--ui-space-4)
    color: var(--ui-text-muted)

  .brand
    display: flex
    align-items: center
    gap: var(--ui-space-3)
    font: var(--ui-type-subheading)
    letter-spacing: -.01em

    svg
      width: 18px
      height: 18px

  .status
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: var(--ui-space-2) var(--ui-space-3)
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

  .column
    display: flex
    flex-direction: column
    align-items: flex-start
    gap: var(--ui-space-3)

    h2
      margin: 0 0 var(--ui-space-1)
      font: var(--ui-type-caption)
      letter-spacing: .02em
      color: var(--ui-text-faint)

  .row
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: var(--ui-space-2) var(--ui-space-5)
    min-height: 56px
    padding-top: var(--ui-space-3)
    padding-bottom: var(--ui-space-3)
    font: var(--ui-type-small)

  .bottom
    border-top: 1px solid var(--ui-line)

  .copyright
    color: var(--ui-text-muted)

  .spacer
    flex: 1

  .social
    display: flex

    svg
      width: 18px
      height: 18px
      fill: currentColor

  @media (max-width: 767px)
    .footer
      margin-top: var(--ui-space-9)

    .top
      grid-template-columns: repeat(2, minmax(0, 1fr))
      padding: var(--ui-space-7) 0

    .about
      grid-column: 1 / -1
</style>
