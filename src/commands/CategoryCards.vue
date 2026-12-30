<script setup>
  import { computed } from "vue"
  import Link from "../components/Link.vue"
  import Badge from "../kit/Badge.vue"
  import IconTile from "../kit/IconTile.vue"
  import { listCommands, pathToCategory } from "../lib/commands.js"
  import { categoryIcon, categoryName } from "./names.js"

  const props = defineProps({ categories: Object, parents: { type: Array, default: () => [] } })

  const cards = computed(() => Object.entries(props.categories).map(([id, category]) => ({
    id,
    count: listCommands(category).length,
    contents: Object.keys(category.categories ?? {}).map(categoryName).concat(category.commands).slice(0, 8).join(", ")
  })))
</script>

<template>
  <div class="categories">
    <Link v-for="card in cards" :key="card.id" class="category ui-level-2" :to="pathToCategory(parents.concat(card.id))">
      <span class="top"><IconTile v-if="!parents.length" :icon="categoryIcon(card.id)" /><strong class="ui-subheading">{{ categoryName(card.id) }}</strong><Badge>{{ card.count }}</Badge></span>
      <span class="contents">{{ card.contents }}</span>
    </Link>
  </div>
</template>

<style lang="stylus" scoped>
  .categories
    display: grid
    grid-template-columns: repeat(3, minmax(0, 1fr))
    gap: var(--ui-space-4)

  .category
    display: flex
    flex-direction: column
    gap: var(--ui-space-3)
    padding: var(--ui-space-5)
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-surface)
    color: var(--ui-text)
    text-decoration: none
    user-select: none
    transition: background-color var(--ui-speed), box-shadow var(--ui-speed)

    &:hover
      background-color: var(--ui-field)

    &:focus-visible
      outline: none
      box-shadow: 0 0 0 3px var(--ui-blue-ring)

  .top
    display: flex
    align-items: center
    gap: var(--ui-space-3)

    strong
      flex: 1

  .contents
    display: -webkit-box
    overflow: hidden
    color: var(--ui-text-muted)
    -webkit-box-orient: vertical
    -webkit-line-clamp: 2

  @media (max-width: 900px)
    .categories
      grid-template-columns: repeat(2, minmax(0, 1fr))

  @media (max-width: 560px)
    .categories
      grid-template-columns: minmax(0, 1fr)
      gap: var(--ui-space-3)

    .category
      padding: var(--ui-space-4)
</style>
