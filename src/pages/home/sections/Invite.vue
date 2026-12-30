<script setup>
  import Icon from "../../../components/Icon.js"
  import Button from "../../../kit/Button.vue"
  import { inviteBot } from "../../../lib/visits.js"
  import { links } from "../../../frame/links.js"
  import LogoGrid from "../LogoGrid.vue"
</script>

<template>
  <section class="home-section">
    <LogoGrid />
    <div class="frame-column">
      <Icon name="wynem-trimmed" />
      <h2 class="ui-headline">Add Wynem to your server</h2>
      <p class="ui-large">Invite Wynem, then set it up from the dashboard.</p>
      <div class="buttons">
        <Button icon="invite" :href="links.invite.href" target="_blank" @click="inviteBot">Invite Wynem</Button>
        <Button secondary icon="discord" :href="links.discord.href" target="_blank">Discord server</Button>
      </div>
    </div>
  </section>
</template>

<style lang="stylus" scoped>
  .home-section
    position: relative
    overflow: hidden
    padding: var(--ui-space-11) 0
    background: linear-gradient(0deg, var(--ui-blue-tint), transparent)

  .logo-grid
    opacity: .08
    mask-image: linear-gradient(to right, #000, rgba(0, 0, 0, .14) 32%, rgba(0, 0, 0, .14) 68%, #000), linear-gradient(to top, #000 60%, transparent)
    mask-composite: intersect

  .frame-column
    position: relative
    display: flex
    flex-direction: column
    align-items: center
    text-align: center

    > svg
      width: 72px
      height: 72px
      margin-bottom: var(--ui-space-7)
      filter: drop-shadow(0 6px 4px rgba(0, 0, 0, .5))

  h2
    margin: 0

  p
    margin: var(--ui-space-4) 0 var(--ui-space-7)
    color: var(--ui-text-soft)

  .buttons
    display: flex
    flex-wrap: wrap
    justify-content: center
    gap: var(--ui-space-3)
</style>
