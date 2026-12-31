<script setup>
  import Icon from "../../../components/Icon.js"
  import Link from "../../../components/Link.vue"
  import Button from "../../../kit/Button.vue"
  import { featureColour, featureGroups, pathToFeature } from "../../../features/features.js"
  import SectionHead from "../SectionHead.vue"
</script>

<template>
  <section class="home-section">
    <div class="frame-column">
      <div class="top">
        <SectionHead title="And a lot more" text="Each feature has its own page that shows you what you can do with it." />
        <Button secondary to="/features">View all features</Button>
      </div>
      <div class="groups">
        <div v-for="group in featureGroups" :key="group.name" class="group">
          <h3><span>{{ group.name }}</span><i>{{ group.features.length }}</i></h3>
          <ul>
            <li v-for="feature in group.features" :key="feature.id">
              <Link class="feature" :to="pathToFeature(feature.id)">
                <Icon :name="feature.icon" :style="{ fill: `var(--ui-${featureColour(feature)}-text)` }" />
                <span>{{ feature.name }}</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="stylus" scoped>
  .top
    display: flex
    align-items: flex-end
    justify-content: space-between
    gap: var(--ui-space-5) var(--ui-space-7)
    margin-bottom: var(--ui-space-7)

  .section-head
    margin-bottom: 0

  .button
    flex: none

  .groups
    display: grid
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))
    align-items: start
    gap: var(--ui-space-7) var(--ui-space-8)

  h3
    display: flex
    align-items: baseline
    justify-content: space-between
    gap: var(--ui-space-3)
    margin: 0 0 var(--ui-space-2)
    padding: 0 0 var(--ui-space-3)
    border-bottom: 1px solid var(--ui-line-strong)
    font: var(--ui-type-caption)
    letter-spacing: .04em
    text-transform: uppercase
    color: var(--ui-blue-text)

    i
      color: var(--ui-text-faint)
      font-style: normal

  ul
    display: flex
    flex-direction: column
    gap: 2px
    margin: 0
    padding: 0
    list-style: none

  .feature
    display: flex
    align-items: center
    gap: var(--ui-space-3)
    height: 34px
    margin: 0 calc(var(--ui-space-3) * -1)
    padding: 0 var(--ui-space-3)
    border-radius: var(--ui-radius)
    color: var(--ui-text-soft)
    font: var(--ui-type-body)
    text-decoration: none
    user-select: none
    transition: background-color var(--ui-speed), color var(--ui-speed)

    &:hover
      background-color: var(--ui-grey-3)
      color: var(--ui-text)

    &:focus-visible
      outline: none
      box-shadow: 0 0 0 3px var(--ui-blue-ring)

    svg
      flex: none
      width: 20px
      height: 20px

    span
      overflow: hidden
      white-space: nowrap
      text-overflow: ellipsis

  @media (max-width: 767px)
    .top
      flex-direction: column
      align-items: flex-start
</style>
