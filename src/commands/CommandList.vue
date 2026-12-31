<script setup>
  import { computed } from "vue"
  import Icon from "../components/Icon.js"
  import Link from "../components/Link.vue"
  import { data, pathToCommand } from "../lib/commands.js"
  import { firstLine, permissionName } from "./names.js"
  import { plainText } from "./text.js"

  const props = defineProps({ items: Array, columns: Boolean })

  const rows = computed(() => props.items.map(({ id, title = id, alias }) => {
    const { description, permissions } = data.value.commands[id]
    return { id, title, alias, description: plainText(firstLine(description)), permission: permissions?.map(permissionName).join(", ") }
  }))
</script>

<template>
  <div class="command-list ui-level-2" :class="{ columns }">
    <Link v-for="row in rows" :key="row.id" class="row" :to="pathToCommand(row.id)">
      <span class="name"><strong>{{ row.title }}</strong><small v-if="row.alias">{{ row.alias }}</small></span>
      <span class="description">{{ row.description }}</span>
      <span v-if="row.permission" class="permission" :title="`You need ${row.permission} to use this`"><Icon name="shield" />{{ row.permission }}</span>
    </Link>
  </div>
</template>

<style lang="stylus" scoped>
  .command-list
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-surface)
    overflow: hidden

  .row
    display: grid
    grid-template-columns: 200px minmax(0, 1fr) auto
    align-items: baseline
    gap: 2px var(--ui-space-5)
    padding: 11px var(--ui-space-5)
    color: var(--ui-text)
    text-decoration: none
    user-select: none
    transition: background-color var(--ui-speed)

    & + .row
      border-top: 1px solid var(--ui-line)

    &:hover
      background-color: var(--ui-field)

    &:focus-visible
      outline: none
      box-shadow: inset 0 0 0 3px var(--ui-blue-ring)

  .name
    min-width: 0
    overflow-wrap: anywhere

  strong
    font: var(--ui-type-strong)

  small
    display: block
    color: var(--ui-text-muted)
    font: var(--ui-type-small)

    &::before
      content: "also "
      color: var(--ui-text-faint)

  .description
    color: var(--ui-text-muted)

  .permission
    color: var(--ui-text-faint)
    font: var(--ui-type-small)
    white-space: nowrap

    svg
      width: 14px
      height: 14px
      margin-right: 6px
      vertical-align: -2px
      fill: currentColor

  stacked()
    .row
      grid-template-columns: minmax(0, 1fr) auto
      padding: var(--ui-space-3) var(--ui-space-4)

    .description
      grid-row: 2
      grid-column: 1 / -1
      font: var(--ui-type-small)

  .columns
    stacked()

  @media (min-width: 768px)
    .columns
      display: grid
      grid-template-columns: repeat(2, minmax(0, 1fr))

      .row
        align-content: start
        padding: var(--ui-space-3) var(--ui-space-5)

        &:nth-child(2)
          border-top: none

        &:nth-child(even)
          border-left: 1px solid var(--ui-line)

        &:last-child:nth-child(odd)
          grid-column: 1 / -1

  @media (max-width: 767px)
    stacked()
</style>
