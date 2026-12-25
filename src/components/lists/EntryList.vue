<script setup>
  import Icon from "../Icon.js"
  import Link from "../Link.vue"
  import Card from "../ui/Card.vue"

  const props = defineProps({ entries: Array, types: Array, path: String })

  const typeName = entry => props.types.find(type => type.id === entry.type).name
</script>

<template>
  <Card class="entries">
    <Link v-for="entry of entries" :key="entry.name" class="entry" :to="`${path}/${encodeURIComponent(entry.name)}`">
      <div class="about">
        <div class="name">{{ entry.name }}</div>
        <div class="description" :class="{ none: !entry.values.description }">{{ entry.values.description || "No description" }}</div>
      </div>
      <div class="type">{{ typeName(entry) }}</div>
      <Icon name="arrow_right" />
    </Link>
  </Card>
</template>

<style lang="stylus" scoped>
  .entries
    overflow: hidden

  .entry
    display: flex
    align-items: center
    gap: 16px
    padding: 16px 20px
    color: var(--color-text-white)
    text-decoration: none
    user-select: none
    transition: background-color .15s

    & + &
      border-top: 1px solid var(--color-grey-lighter)

    &:hover
      background-color: var(--color-grey-lighter)

    svg
      width: 20px
      height: 20px
      flex-shrink: 0
      fill: var(--dc-text-faint)

  .about
    flex: 1
    min-width: 0

  .name, .description
    white-space: nowrap
    overflow: hidden
    text-overflow: ellipsis

  .name
    font-size: 1.1rem
    font-weight: 700

  .description
    margin-top: 4px
    color: var(--dc-text-muted)

  .none
    color: var(--color-secondary)

  .type
    flex-shrink: 0
    padding: 4px 8px
    border-radius: 6px
    background-color: var(--color-grey)
    font-size: .85rem
    color: var(--dc-text-soft)
</style>
