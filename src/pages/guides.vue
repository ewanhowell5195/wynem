<script setup>
  import ContentBlocks from "../components/ContentBlocks.vue"
  import Link from "../components/Link.vue"
  import PageBanner from "../frame/PageBanner.vue"
  import { guides, pathToGuide } from "../guides/guides.js"
  import Button from "../kit/Button.vue"
  import IconTile from "../kit/IconTile.vue"
</script>

<template>
  <div class="guides">
    <PageBanner>
      <h1 class="ui-headline">Guides</h1>
      <p class="ui-large">Help with the parts of Wynem that take a bit more explaining.</p>
    </PageBanner>
    <div class="frame-column list">
      <article v-for="guide in guides" :key="guide.id" class="guide ui-level-2">
        <header>
          <IconTile :icon="guide.icon" />
          <div>
            <h2 class="ui-title">{{ guide.name }}</h2>
            <p>{{ guide.description }}</p>
          </div>
        </header>
        <ContentBlocks class="preview" :blocks="guide.preview" />
        <nav :aria-label="`${guide.name} sections`">
          <Link v-for="section in guide.sections" :key="section.id" :to="`${pathToGuide(guide.id)}#${section.id}`">{{ section.name }}</Link>
        </nav>
        <Button class="read" :to="pathToGuide(guide.id)">Read the guide</Button>
      </article>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  h1, h2, p
    margin: 0

  .ui-large
    margin-top: var(--ui-space-3)
    color: var(--ui-text-soft)

  .list
    display: grid
    grid-template-columns: repeat(2, minmax(0, 1fr))
    grid-template-rows: auto auto 1fr auto
    gap: 0 var(--ui-space-4)
    padding-top: var(--ui-space-7)
    padding-bottom: var(--ui-section)

  .guide
    display: grid
    grid-template-columns: minmax(0, 1fr)
    grid-template-rows: subgrid
    grid-row: span 4
    align-items: start
    gap: var(--ui-space-5)
    margin-bottom: var(--ui-space-4)
    padding: var(--ui-space-6)
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-surface)

  header
    display: flex
    gap: var(--ui-space-4)

    p
      margin-top: var(--ui-space-1)
      color: var(--ui-text-soft)
      font: var(--ui-type-body)

  .preview
    align-self: center

    > :deep(:first-child)
      margin-top: 0

  nav
    display: grid
    grid-template-columns: repeat(2, minmax(0, 1fr))
    gap: var(--ui-space-2) var(--ui-space-5)

    a
      justify-self: start
      border-radius: var(--ui-radius-small)
      color: var(--ui-blue-text)
      font: var(--ui-type-body)
      text-decoration: none
      user-select: none

      &:hover
        text-decoration: underline

      &:focus-visible
        outline: none
        box-shadow: 0 0 0 3px var(--ui-blue-ring)

  .read
    justify-self: start

  @media (max-width: 900px)
    .list
      grid-template-columns: minmax(0, 1fr)
      grid-template-rows: none

  @media (max-width: 767px)
    .guide
      padding: var(--ui-space-5)
</style>
