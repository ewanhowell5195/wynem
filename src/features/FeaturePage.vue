<script setup>
  import { computed } from "vue"
  import BackLink from "../components/BackLink.vue"
  import ContentBlocks from "../components/ContentBlocks.vue"
  import DiscordMock from "../discord/DiscordMock.vue"
  import PageBanner from "../frame/PageBanner.vue"
  import Button from "../kit/Button.vue"
  import FeatureCommands from "./FeatureCommands.vue"
  import FeatureTiles from "./FeatureTiles.vue"
  import { features } from "./features.js"
  import { linkLabel } from "./names.js"

  const props = defineProps({ feature: Object, content: Object })

  const sections = computed(() => {
    let rows = 0
    return props.content.sections.map(section => Object.assign({ flip: !section.wide && rows++ % 2 === 0 }, section))
  })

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
          <div class="buttons">
            <Button :to="content.link.to">{{ linkLabel(content.link) }}</Button>
            <Button v-if="content.commands" secondary :to="content.commands">View commands</Button>
          </div>
        </div>
        <div class="demo"><DiscordMock v-for="(block, i) in content.demo" :key="i" :block="block" /></div>
      </div>
    </PageBanner>
    <div class="sections">
      <div v-for="section in sections" :key="section.name" :class="{ 'band ui-navy': section.band }">
        <section class="frame-column section" :class="{ wide: section.wide, flip: section.flip }">
          <div class="text">
            <h2 class="ui-title">{{ section.name }}</h2>
            <ContentBlocks :blocks="section.text" />
          </div>
          <ContentBlocks class="example" :blocks="section.content" />
        </section>
      </div>
      <FeatureCommands class="frame-column" v-bind="content.commandList" />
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

    :deep(.has-thumbnail > .embed-image)
      max-width: unquote("min(100%, 400px, 100vw - 172px)")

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

  .band
    padding: var(--ui-section) 0
    background-color: var(--ui-surface)

  .section.flip .text
    order: 1

  .section.wide
    grid-template-columns: minmax(0, 1fr)

    .text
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

  .example > :deep(h3)
    margin: var(--ui-space-8) 0 0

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

    .section.flip .text
      order: 0
</style>
