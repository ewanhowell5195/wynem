<script setup>
  import ArrowLink from "../components/ArrowLink.vue"
  import PageBanner from "../frame/PageBanner.vue"
  import { data, pathToCommand } from "../lib/commands.js"
  import { contextCommands } from "./names.js"
  import CategoryCards from "./CategoryCards.vue"
  import CommandSearch from "./CommandSearch.vue"
  import PopularCommands from "./PopularCommands.vue"
  import SearchResults from "./SearchResults.vue"
  import { usage } from "./usage.js"

  const search = defineModel("search")
</script>

<template>
  <div class="commands-home">
    <PageBanner>
      <h1 class="ui-headline">Commands</h1>
      <CommandSearch v-model="search" />
    </PageBanner>
    <div class="frame-column body">
      <SearchResults v-if="search.trim()" :query="search" />
      <template v-else>
        <CategoryCards :categories="data.categories" />
        <div class="ways">
          <section>
            <h2 class="ui-subheading">Slash commands</h2>
            <p>Type <code class="ui-code">/</code> in Discord, then pick a command from the list.</p>
          </section>
          <section>
            <h2 class="ui-subheading">Prefix commands</h2>
            <p>Start a message with <code class="ui-code">e!</code>, then the command name. You can ping Wynem instead of using the prefix.</p>
            <ArrowLink :to="pathToCommand('prefix')">Change the prefix</ArrowLink>
          </section>
          <section>
            <h2 class="ui-subheading">Right-click commands</h2>
            <p>Right-click a member or a message, then pick a command under Apps.</p>
            <ArrowLink :to="contextCommands.path">View right-click commands</ArrowLink>
          </section>
        </div>
        <PopularCommands v-if="usage" />
      </template>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .page-banner
    text-align: center

  h1
    margin: 0 0 var(--ui-space-5)

  form
    max-width: 560px
    margin: 0 auto
    text-align: left

  .body
    padding-top: var(--ui-space-7)
    padding-bottom: var(--ui-space-10)

  .ways
    display: grid
    grid-template-columns: repeat(3, minmax(0, 1fr))
    gap: var(--ui-space-6) var(--ui-space-7)
    margin-top: var(--ui-space-9)

    h2
      margin: 0

    p
      margin: var(--ui-space-2) 0 0
      color: var(--ui-text-muted)

  .arrow-link
    margin-top: var(--ui-space-3)

  @media (max-width: 767px)
    .ways
      grid-template-columns: minmax(0, 1fr)
</style>
