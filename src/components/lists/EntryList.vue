<script setup>
  import Icon from "../Icon.js"
  import Link from "../Link.vue"

  const props = defineProps({ groups: Array, columns: Object, types: Array, path: String, icon: { type: String, default: "arrow_right" } })

  const typeOf = entry => props.types.find(type => type.id === entry.type)
</script>

<template>
  <div class="entries">
    <table>
      <thead>
        <tr>
          <th class="title">{{ columns.title }}</th>
          <th>{{ columns.summary }}</th>
          <th v-if="types.length > 1">Type</th>
        </tr>
      </thead>
      <tbody v-for="group of groups" :key="group.name">
        <tr v-if="group.name" class="group"><th colspan="5"><h2>{{ group.name }}</h2></th></tr>
        <tr v-for="entry of group.entries" :key="entry.name" class="entry">
          <td class="picture"><Icon :name="typeOf(entry).icon" /></td>
          <td class="title">
            <Link class="open" :to="`${path}/${encodeURIComponent(entry.name)}`">
              <span class="name">{{ entry.title }}</span>
              <span v-if="entry.subtitle" class="aliases">{{ entry.subtitle }}</span>
            </Link>
          </td>
          <td class="description" :class="{ none: !entry.summary }">{{ entry.summary || "No description" }}</td>
          <td v-if="types.length > 1" class="type">{{ typeOf(entry).name }}</td>
          <td class="actions"><slot :entry="entry"><Icon :name="icon" /></slot></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style lang="stylus" scoped>
  .entries
    container: entries / inline-size
    overflow: hidden
    border-radius: inherit

  table, tbody
    display: block

  thead
    display: none

  th, td
    padding: 0
    text-align: left

  .entry
    position: relative
    display: grid
    grid-template-columns: auto minmax(0, 1fr) auto
    grid-template-areas: "picture title actions" "picture description actions"
    align-items: center
    gap: 2px 16px
    padding: 12px 20px
    border-top: 1px solid var(--color-grey-lighter)
    user-select: none
    transition: background-color .15s

    &:hover
      background-color: var(--color-grey-lighter)

  .group, .group th
    display: block

  .group
    h2
      margin: 0
      padding: 24px 20px 12px
      font-size: 1.15rem

  tbody:first-of-type .group h2
    padding-top: 16px

  .picture
    grid-area: picture
    display: flex
    padding: 10px
    border-radius: 8px
    background-color: var(--color-inset, var(--color-grey))

    svg
      width: 20px
      height: 20px
      fill: var(--color-blue-light)

  .entry .title
    grid-area: title
    min-width: 0

  .open
    display: flex
    align-items: baseline
    gap: 10px
    color: var(--color-text-white)
    text-decoration: none

    &::after
      content: ""
      position: absolute
      inset: 0

  .name, .aliases, .description
    white-space: nowrap
    overflow: hidden
    text-overflow: ellipsis

  .name
    font-size: 1.1rem
    font-weight: 700

  .aliases
    flex: 1
    min-width: 40px
    font-size: .85rem
    color: var(--dc-text-faint)

  .description
    grid-area: description
    color: var(--dc-text-muted)

  .none
    color: var(--color-secondary)

  .type
    display: none
    white-space: nowrap
    color: var(--dc-text-soft)

  .actions
    grid-area: actions
    display: flex
    justify-content: flex-end
    gap: 4px

    > svg
      width: 20px
      height: 20px
      fill: var(--dc-text-faint)

    :deep(.icon-button)
      position: relative
      z-index: 1

  @container entries (min-width: 800px)
    table
      display: grid
      grid-template-columns: auto fit-content(40%) fit-content(100%) auto 1fr
      column-gap: 40px

    thead, tbody, tr, .entry
      display: grid
      grid-column: 1 / -1
      grid-template-columns: subgrid

    thead tr
      padding: 10px 20px
      font-size: .9rem
      color: var(--dc-text-faint)

      .title
        grid-column: span 2

    .group th
      grid-column: 1 / -1

    tbody:first-of-type .group
      border-top: 1px solid var(--color-grey-lighter)

    .entry
      grid-template-areas: "picture title description type actions"
      gap: 0 40px

    .picture
      margin-right: -24px

    .entry .title
      overflow: hidden

    .type
      display: block
      grid-area: type
</style>
