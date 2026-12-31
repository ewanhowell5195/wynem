<script setup>
  import Link from "../components/Link.vue"
  import IconTile from "../kit/IconTile.vue"
  import { featureColour, pathToFeature } from "./features.js"

  defineProps({ name: String, features: Array })
</script>

<template>
  <section class="feature-tiles">
    <h2 class="ui-title">{{ name }}</h2>
    <div class="tiles">
      <Link v-for="feature in features" :key="feature.id" class="tile ui-level-2" :to="pathToFeature(feature.id)">
        <IconTile :icon="feature.icon" :colour="featureColour(feature)" />
        <strong>{{ feature.name }}</strong>
        <p>{{ feature.description }}</p>
      </Link>
    </div>
  </section>
</template>

<style lang="stylus" scoped>
  h2
    margin: 0

  .tiles
    display: grid
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr))
    gap: var(--ui-space-4)
    margin-top: var(--ui-space-5)

  .tile
    display: flex
    flex-direction: column
    align-items: flex-start
    padding: var(--ui-space-5)
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-surface)
    color: var(--ui-text)
    text-decoration: none
    user-select: none
    transition: background-color var(--ui-speed)

    &:hover
      background-color: var(--ui-field)

    &:focus-visible
      outline: none
      box-shadow: 0 0 0 3px var(--ui-blue-ring)

    strong
      margin-top: var(--ui-space-4)
      font: var(--ui-type-heading)

    p
      margin: var(--ui-space-1) 0 0
      color: var(--ui-text-muted)
      font: var(--ui-type-body)
</style>
