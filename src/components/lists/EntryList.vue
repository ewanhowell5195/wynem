<script setup>
  import Icon from "../Icon.js"
  import Link from "../Link.vue"

  const props = defineProps({ entries: Array, types: Array, path: String, icon: { type: String, default: "arrow_right" } })

  const typeOf = entry => props.types.find(type => type.id === entry.type)
</script>

<template>
  <div class="entries">
    <div v-for="entry of entries" :key="entry.name" class="entry">
      <div class="picture"><Icon :name="typeOf(entry).icon" /></div>
      <Link class="open" :to="`${path}/${encodeURIComponent(entry.name)}`">
        <span class="name">{{ entry.title }}</span>
        <span v-if="entry.subtitle" class="aliases">{{ entry.subtitle }}</span>
      </Link>
      <div class="description" :class="{ none: !entry.summary }">{{ entry.summary || "No description" }}</div>
      <div v-if="types.length > 1" class="type">{{ typeOf(entry).name }}</div>
      <div class="actions"><slot :entry="entry"><Icon :name="icon" /></slot></div>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .entries
    container: entries / inline-size
    overflow: hidden

  .entry
    position: relative
    display: grid
    grid-template-columns: auto minmax(0, 1fr) auto
    grid-template-areas: "picture name actions" "picture description actions"
    align-items: center
    gap: 2px 16px
    padding: 12px 20px
    user-select: none
    transition: background-color .15s

    & + &
      border-top: 1px solid var(--color-grey-lighter)

    &:hover
      background-color: var(--color-grey-lighter)

  .picture
    grid-area: picture
    display: flex
    padding: 10px
    border-radius: 8px
    background-color: var(--color-grey)

    svg
      width: 20px
      height: 20px
      fill: var(--color-blue-light)

  .open
    grid-area: name
    min-width: 0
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
    color: var(--dc-text-soft)

  .actions
    grid-area: actions
    display: flex
    gap: 4px

    > svg
      width: 20px
      height: 20px
      fill: var(--dc-text-faint)

    :deep(.icon-button)
      position: relative
      z-index: 1

  @container entries (min-width: 800px)
    .entry
      grid-template-columns: auto minmax(0, 2fr) minmax(0, 3fr) auto auto
      grid-template-areas: "picture name description type actions"

    .type
      display: block
      grid-area: type
      width: 140px
</style>
