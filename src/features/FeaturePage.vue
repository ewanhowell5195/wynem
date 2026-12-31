<script setup>
  import { computed } from "vue"
  import BackLink from "../components/BackLink.vue"
  import ContentBlocks from "../components/ContentBlocks.vue"
  import Icon from "../components/Icon.js"
  import DiscordMock from "../discord/DiscordMock.vue"
  import PageBanner from "../frame/PageBanner.vue"
  import Button from "../kit/Button.vue"
  import FeatureTiles from "./FeatureTiles.vue"
  import { features } from "./features.js"

  const props = defineProps({ feature: Object, content: Object })

  const more = computed(() => {
    const index = features.indexOf(props.feature)
    return features.slice(index + 1).concat(features.slice(0, index)).slice(0, 4)
  })
</script>

<template>
  <div class="feature">
    <PageBanner>
      <div class="hero">
        <div>
          <BackLink to="/features">Features</BackLink>
          <h1 class="ui-display">{{ feature.name }}</h1>
          <p class="ui-large">{{ feature.description }}</p>
          <ul v-if="content.points">
            <li v-for="point in content.points" :key="point"><Icon name="check-bold" />{{ point }}</li>
          </ul>
          <div class="buttons">
            <Button :to="content.link.to">{{ content.link.label ?? "Set up in the dashboard" }}</Button>
            <Button v-if="content.commands" secondary :to="content.commands">View commands</Button>
          </div>
        </div>
        <div class="demo"><DiscordMock v-for="block in [].concat(content.demo)" :block="block" /></div>
      </div>
    </PageBanner>
    <div v-if="content.sections.length" class="frame-column sections">
      <section v-for="section in content.sections" :key="section.name" class="section" :class="{ wide: section.wide }">
        <div class="text">
          <h2 class="ui-title">{{ section.name }}</h2>
          <ContentBlocks :blocks="section.text" />
        </div>
        <ContentBlocks class="example" :blocks="section.content" />
      </section>
    </div>
    <div class="frame-column more">
      <FeatureTiles name="More features" :features="more" />
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .hero, .section
    display: grid
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr)
    align-items: center
    gap: var(--ui-space-6) var(--ui-space-10)

  .demo, .example
    container-type: inline-size

    :deep(.embed-image)
      max-width: unquote("min(400px, 100vw - 172px, 100cqw - 89px)")

  .hero
    min-height: 460px

  .back-link
    margin-bottom: var(--ui-space-3)

  h1
    margin: 0

  p
    margin: var(--ui-space-3) 0 0
    color: var(--ui-text-soft)
    text-wrap: pretty

  ul
    display: flex
    flex-direction: column
    gap: var(--ui-space-3)
    margin: var(--ui-space-6) 0 0
    padding: 0
    list-style: none

  li
    display: flex
    gap: var(--ui-space-3)
    color: var(--ui-text-soft)
    font: var(--ui-type-body)

    svg
      flex: none
      width: 18px
      height: 18px
      margin-top: 1px
      fill: var(--ui-blue-text)

  .buttons
    display: flex
    flex-wrap: wrap
    gap: var(--ui-space-3)
    margin-top: var(--ui-space-7)

  .sections
    display: flex
    flex-direction: column
    gap: var(--ui-space-10)
    padding-top: var(--ui-space-7)
    padding-bottom: var(--ui-space-9)

  .section:nth-child(even) .text
    order: 1

  .section.wide
    grid-template-columns: minmax(0, 1fr)

    .text
      order: 0
      max-width: 640px

  .text
    max-width: 560px

  h2
    margin: 0

  .text :deep(p)
    margin: var(--ui-space-3) 0 0
    color: var(--ui-text-soft)
    font: var(--ui-type-large)
    text-wrap: pretty

  .example > :deep(:first-child)
    margin-top: 0

  .more
    padding-top: var(--ui-space-7)
    padding-bottom: var(--ui-section)

  @media (max-width: 900px)
    .hero
      grid-template-columns: minmax(0, 1fr)
      min-height: 0

    .section
      grid-template-columns: minmax(0, 1fr)

    .section:nth-child(even) .text
      order: 0
</style>
