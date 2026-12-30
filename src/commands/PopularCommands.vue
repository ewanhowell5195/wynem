<script setup>
  import { computed } from "vue"
  import Link from "../components/Link.vue"
  import { data, pathToCommand } from "../lib/commands.js"
  import { firstLine } from "./names.js"
  import { plainText } from "./text.js"
  import { mostUsed, usage } from "./usage.js"

  const lists = computed(() => [
    { name: "Popular this week", commands: mostUsed(usage.value.week, 5) },
    { name: "Most used of all time", commands: mostUsed(usage.value.total, 5) }
  ].filter(list => list.commands.length))
</script>

<template>
  <div class="popular">
    <section v-for="list in lists" :key="list.name">
      <h2 class="ui-heading">{{ list.name }}</h2>
      <ol class="ui-level-2">
        <li v-for="([id, count], i) in list.commands" :key="id">
          <Link :to="pathToCommand(id)">
            <span class="rank">{{ i + 1 }}</span>
            <strong>{{ id }}</strong>
            <span class="count">{{ count.toLocaleString("en") }} {{ count === 1 ? "use" : "uses" }}</span>
            <span class="description">{{ plainText(firstLine(data.commands[id].description)) }}</span>
          </Link>
        </li>
      </ol>
    </section>
  </div>
</template>

<style lang="stylus" scoped>
  .popular
    display: grid
    grid-template-columns: repeat(2, minmax(0, 1fr))
    gap: var(--ui-space-7) var(--ui-space-4)
    margin-top: var(--ui-space-9)

  h2
    margin: 0 0 var(--ui-space-3)

  ol
    margin: 0
    padding: 0
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-surface)
    list-style: none
    overflow: hidden

  li + li
    border-top: 1px solid var(--ui-line)

  a
    display: grid
    grid-template-columns: 20px minmax(0, 1fr) auto
    align-items: baseline
    gap: 2px var(--ui-space-3)
    padding: var(--ui-space-3) var(--ui-space-5)
    color: var(--ui-text)
    text-decoration: none
    user-select: none
    transition: background-color var(--ui-speed)

    &:hover
      background-color: var(--ui-field)

    &:focus-visible
      outline: none
      box-shadow: inset 0 0 0 3px var(--ui-blue-ring)

  .rank
    color: var(--ui-blue-text)
    font: var(--ui-type-strong)

  strong
    font: var(--ui-type-strong)
    overflow-wrap: anywhere

  .count
    color: var(--ui-text-muted)
    font: var(--ui-type-small)

  .description
    grid-column: 2 / -1
    color: var(--ui-text-muted)
    font: var(--ui-type-small)
    overflow: hidden
    text-overflow: ellipsis
    white-space: nowrap

  @media (max-width: 767px)
    .popular
      grid-template-columns: minmax(0, 1fr)

    a
      padding: var(--ui-space-3) var(--ui-space-4)
</style>
