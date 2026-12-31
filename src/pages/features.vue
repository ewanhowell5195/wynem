<script setup>
  import FeatureTiles from "../features/FeatureTiles.vue"
  import { featureGroups } from "../features/features.js"
  import PageBanner from "../frame/PageBanner.vue"
</script>

<template>
  <div class="features">
    <PageBanner>
      <h1 class="ui-headline">Features</h1>
      <p class="ui-large">Everything you can set up in your server with Wynem.</p>
    </PageBanner>
    <div class="frame-column groups">
      <FeatureTiles v-for="group in featureGroups" :key="group.name" :name="group.name" :features="group.features" />
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  h1, p
    margin: 0

  p
    margin-top: var(--ui-space-3)
    color: var(--ui-text-soft)

  .groups
    display: flex
    flex-direction: column
    gap: var(--ui-space-9)
    padding-top: var(--ui-space-7)
    padding-bottom: var(--ui-section)
</style>
