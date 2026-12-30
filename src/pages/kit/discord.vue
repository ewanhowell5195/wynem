<script setup>
  import KitShell from "./Shell.vue"
  import DiscordMock from "../../discord/DiscordMock.vue"
  import MessageFrame from "../../discord/MessageFrame.vue"
  import EmbedCard from "../../discord/EmbedCard.vue"
  import { groups, written } from "./showcase.js"

  const titles = groups.map(group => group.title).concat("User written text")

  const id = title => `dc-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`

  function jump(title) {
    document.getElementById(id(title)).scrollIntoView({ behavior: "smooth" })
  }
</script>

<template>
  <KitShell>
    <template #nav>
      <a v-for="title in titles" :key="title" :href="`#${id(title)}`" @click.prevent="jump(title)">{{ title }}</a>
    </template>

    <main>
      <div class="intro">
        <h1 class="ui-title">Discord components</h1>
        <p class="ui-small">Every Discord mock the site can draw, on the kit's colours and font.</p>
      </div>
      <section v-for="group in groups" :key="group.title" :id="id(group.title)">
        <h2 class="ui-heading">{{ group.title }}</h2>
        <div class="mocks">
          <DiscordMock v-for="block in group.blocks" :block="block" :outline="block.outline" />
        </div>
      </section>
      <section :id="id('User written text')">
        <h2 class="ui-heading">User written text</h2>
        <div class="mocks">
          <MessageFrame :data="{}">
            <EmbedCard untrusted :data="written.embed" :placeholders="written.placeholders" :roles="written.roles" />
          </MessageFrame>
        </div>
      </section>
    </main>
  </KitShell>
</template>

<style lang="stylus" scoped>
  main
    display: flex
    flex-direction: column
    gap: var(--ui-space-8)
    max-width: 800px
    margin: 0 auto
    padding: var(--ui-space-8) var(--ui-space-7) var(--ui-space-10)

  .intro
    display: flex
    flex-direction: column
    gap: var(--ui-space-2)

  h1, h2, p
    margin: 0

  section
    display: flex
    flex-direction: column
    gap: var(--ui-space-3)
    scroll-margin-top: 76px

  @media (max-width: 600px)
    main
      padding: var(--ui-space-6) var(--ui-space-3) var(--ui-space-9)
</style>
