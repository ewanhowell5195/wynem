<script setup>
  import ContentBlocks from "../components/ContentBlocks.vue"
  import { links } from "../frame/links.js"
  import PageBanner from "../frame/PageBanner.vue"
  import Button from "../kit/Button.vue"
  import IconTile from "../kit/IconTile.vue"
  import { pathToCommand } from "../lib/commands.js"

  const ways = [
    {
      name: "Get help",
      icon: "discord",
      text: "Ask in the Discord server if you are stuck, or have a question about how something works.",
      label: "Join the Discord server",
      link: { href: links.discord.href, target: "_blank" }
    },
    {
      name: "Send an email",
      icon: "mail",
      text: "Use this for anything private, such as asking for your data to be removed.",
      label: "contact@wynem.com",
      link: { href: "mailto:contact@wynem.com", secondary: true }
    },
    {
      name: "Report a bug",
      icon: "bug",
      colour: "red",
      command: "/bot bugreport",
      text: "in any server that has Wynem. Your report is posted in the Discord server, where you can follow it.",
      label: "View the command",
      link: { to: pathToCommand("bugreport"), secondary: true }
    },
    {
      name: "Suggest something",
      icon: "bulb",
      colour: "amber",
      command: "/bot suggest",
      text: "to ask for a new command or feature, or a change to one that Wynem already has.",
      label: "View the command",
      link: { to: pathToCommand("suggest"), secondary: true }
    }
  ]

  const details = [{
    type: "list",
    layout: "grid",
    items: [
      ["What you did", "The command or setting you used, and exactly what you entered"],
      ["What happened", "The whole error message, or a screenshot of it"],
      ["What you expected", "What you thought Wynem would do instead"],
      ["Where it happened", "Whether it is only in one server, or everywhere you try it"]
    ]
  }]
</script>

<template>
  <div class="contact">
    <PageBanner>
      <h1 class="ui-headline">Contact</h1>
      <p class="ui-large">Get help with Wynem, report a bug, or suggest something new.</p>
    </PageBanner>
    <div class="frame-column body">
      <div class="ways">
        <section v-for="way in ways" :key="way.name" class="way ui-level-2">
          <IconTile :icon="way.icon" :colour="way.colour" />
          <div>
            <h2 class="ui-title">{{ way.name }}</h2>
            <p v-if="way.command">Use <code class="ui-code">{{ way.command }}</code> {{ way.text }}</p>
            <p v-else>{{ way.text }}</p>
          </div>
          <Button v-bind="way.link">{{ way.label }}</Button>
        </section>
      </div>
      <section class="details">
        <h2 class="ui-title">What to include in a bug report</h2>
        <ContentBlocks :blocks="details" />
      </section>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  h1, h2, p
    margin: 0

  .ui-large
    margin-top: var(--ui-space-3)
    color: var(--ui-text-soft)

  .body
    padding-top: var(--ui-space-7)
    padding-bottom: var(--ui-section)

  .ways
    display: grid
    grid-template-columns: repeat(2, minmax(0, 1fr))
    gap: var(--ui-space-4)

  .way
    display: grid
    grid-template-columns: auto minmax(0, 1fr)
    grid-template-rows: 1fr auto
    gap: var(--ui-space-5) var(--ui-space-4)
    padding: var(--ui-space-6)
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-surface)

    p
      margin-top: var(--ui-space-1)
      color: var(--ui-text-soft)
      font: var(--ui-type-body)

    .button
      grid-column: 2
      justify-self: start

  .details
    margin-top: var(--ui-section)

  @media (max-width: 767px)
    .ways
      grid-template-columns: minmax(0, 1fr)

    .way
      padding: var(--ui-space-5)

      .button
        grid-column: 1 / -1
</style>
