<script setup>
  import Icon from "../components/Icon.js"
  import Link from "../components/Link.vue"
  import LogoGrid from "../components/LogoGrid.vue"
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
    <header>
      <LogoGrid />
      <div class="frame-column">
        <h1 class="ui-headline">Commands</h1>
        <CommandSearch v-model="search" />
      </div>
    </header>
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
            <Link class="more" :to="pathToCommand('prefix')">Change the prefix<Icon name="arrow_right" /></Link>
          </section>
          <section>
            <h2 class="ui-subheading">Right-click commands</h2>
            <p>Right-click a member or a message, then pick a command under Apps.</p>
            <Link class="more" :to="contextCommands.path">View right-click commands<Icon name="arrow_right" /></Link>
          </section>
        </div>
        <PopularCommands v-if="usage" />
      </template>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  header
    position: relative
    overflow: hidden
    padding: var(--ui-space-9) 0
    background: linear-gradient(180deg, var(--ui-blue-tint), transparent)
    text-align: center

    .frame-column
      position: relative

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

  .more
    display: inline-flex
    align-items: center
    gap: var(--ui-space-1)
    margin-top: var(--ui-space-3)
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

  @media (max-width: 767px)
    .ways
      grid-template-columns: minmax(0, 1fr)
</style>
