<script setup>
  import Icon from "../../../components/Icon.js"
  import Link from "../../../components/Link.vue"
  import SectionHead from "../SectionHead.vue"
  import { categories, images } from "../data.js"

  const area = Object.fromEntries(categories.map(category => [category.id, category]))

  const records = [
    { type: "Warning", icon: "warning", reason: "Spamming links", id: "1056" },
    { type: "Note", icon: "edit", reason: "Told where the rules are", id: "1055" },
    { type: "Timeout", icon: "clock", reason: "Carried on after a warning", id: "1054" }
  ]

  const switches = [
    { name: "Tickets", icon: "ticket", on: true },
    { name: "Join messages", icon: "door", on: true },
    { name: "Starboard", icon: "star", on: false }
  ]
</script>

<template>
  <section class="home-section">
    <div class="frame-column">
      <SectionHead title="What Wynem does" text="Its commands and features cover six areas, from moderation to Minecraft." />
      <div class="bento">
        <Link class="tile wide moderation ui-level-2" :to="area.moderation.to">
          <div class="text">
            <Icon class="badge" :name="area.moderation.icon" />
            <h3 class="ui-heading">{{ area.moderation.name }}<Icon class="go" name="arrow_up_right" /></h3>
            <p>{{ area.moderation.text }}</p>
          </div>
          <ul class="records ui-level-3" aria-hidden="true">
            <li v-for="record in records" :key="record.id" :class="record.icon">
              <Icon :name="record.icon" />
              <div>
                <strong>{{ record.type }}</strong>
                <span>{{ record.reason }}</span>
              </div>
              <code>{{ record.id }}</code>
            </li>
          </ul>
        </Link>
        <Link class="tile tall images ui-level-2" :to="area.images.to">
          <div class="text">
            <Icon class="badge" :name="area.images.icon" />
            <h3 class="ui-heading">{{ area.images.name }}<Icon class="go" name="arrow_up_right" /></h3>
            <p>{{ area.images.text }}</p>
          </div>
          <div class="picture">
            <img :src="images.fjord" alt="A fjord seen from a cliff" loading="lazy">
            <img class="after" :src="images.fjordGreyscale" alt="The same photo after the greyscale command" loading="lazy">
            <code>/imagefilter greyscale</code>
          </div>
        </Link>
        <Link class="tile wide server ui-level-2" :to="area.server.to">
          <div class="text">
            <Icon class="badge" :name="area.server.icon" />
            <h3 class="ui-heading">{{ area.server.name }}<Icon class="go" name="arrow_up_right" /></h3>
            <p>{{ area.server.text }}</p>
          </div>
          <ul class="switches ui-level-3" aria-hidden="true">
            <li v-for="item in switches" :key="item.name">
              <Icon :name="item.icon" />
              <strong>{{ item.name }}</strong>
              <i :class="{ on: item.on }"></i>
            </li>
          </ul>
        </Link>
        <Link class="tile utility ui-level-2" :to="area.utility.to">
          <div class="text">
            <Icon class="badge" :name="area.utility.icon" />
            <h3 class="ui-heading">{{ area.utility.name }}<Icon class="go" name="arrow_up_right" /></h3>
            <p>{{ area.utility.text }}</p>
          </div>
        </Link>
        <Link class="tile fun ui-level-2" :to="area.fun.to">
          <div class="text">
            <Icon class="badge" :name="area.fun.icon" />
            <h3 class="ui-heading">{{ area.fun.name }}<Icon class="go" name="arrow_up_right" /></h3>
            <p>{{ area.fun.text }}</p>
          </div>
        </Link>
        <Link class="tile minecraft ui-level-2" :to="area.minecraft.to">
          <div class="text">
            <Icon class="badge" :name="area.minecraft.icon" />
            <h3 class="ui-heading">{{ area.minecraft.name }}<Icon class="go" name="arrow_up_right" /></h3>
            <p>{{ area.minecraft.text }}</p>
          </div>
          <i class="head" :style="{ backgroundImage: `url(${images.skin})` }"></i>
        </Link>
      </div>
    </div>
  </section>
</template>

<style lang="stylus" scoped>
  .bento
    display: grid
    grid-template-columns: repeat(3, minmax(0, 1fr))
    grid-template-areas: "moderation moderation images" "server server images" "utility fun minecraft"
    gap: var(--ui-space-4)

  .moderation
    grid-area: moderation

  .images
    grid-area: images

  .minecraft
    grid-area: minecraft

  .utility
    grid-area: utility

  .fun
    grid-area: fun

  .server
    grid-area: server

  .tile
    position: relative
    display: flex
    gap: var(--ui-space-5)
    min-width: 0
    padding: var(--ui-space-6)
    border: 1px solid transparent
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-surface)
    color: var(--ui-text)
    text-decoration: none
    user-select: none
    transition: border-color var(--ui-speed)

    &:hover
      border-color: var(--ui-line-control)

      .go
        fill: var(--ui-blue-text)

    &:focus-visible
      outline: none
      box-shadow: 0 0 0 3px var(--ui-blue-ring)

  .text
    flex: 1
    min-width: 0

  .badge
    display: block
    width: 40px
    height: 40px
    padding: var(--ui-space-2)
    border-radius: var(--ui-radius)
    background-color: var(--ui-blue-tint)
    fill: var(--ui-blue-text)

  h3
    display: flex
    align-items: center
    gap: var(--ui-space-2)
    margin: var(--ui-space-4) 0 0

  p
    margin: var(--ui-space-2) 0 0
    color: var(--ui-text-muted)
    font: var(--ui-type-body)
    line-height: 1.55

  .go
    flex: none
    width: 18px
    height: 18px
    fill: var(--ui-text-faint)
    transition: fill var(--ui-speed)

  .wide
    align-items: center
    gap: var(--ui-space-7)

    .text
      flex: 1 1 0

  .records, .switches
    flex: 1.15 1 0
    min-width: 0
    margin: 0
    padding: 0
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-surface)
    list-style: none

    li
      display: flex
      align-items: center
      gap: var(--ui-space-3)
      padding: var(--ui-space-3) var(--ui-space-4)

      & + li
        border-top: 1px solid var(--ui-line)

    strong
      font: var(--ui-type-strong)

  .records
    svg
      flex: none
      width: 30px
      height: 30px
      padding: var(--ui-space-2)
      border-radius: var(--ui-radius)
      background-color: var(--ui-blue-tint)
      fill: var(--ui-blue-text)

    .warning svg
      background-color: var(--ui-amber-tint)
      fill: var(--ui-amber)

    .clock svg
      background-color: var(--ui-red-tint)
      fill: var(--ui-red-text)

    div
      flex: 1
      min-width: 0

    strong, span
      display: block

    span
      overflow: hidden
      color: var(--ui-text-muted)
      font: var(--ui-type-small)
      text-overflow: ellipsis
      white-space: nowrap

    code
      padding: 2px var(--ui-space-2)
      border-radius: var(--ui-radius)
      background-color: var(--ui-field)
      color: var(--ui-text-soft)
      font: var(--ui-type-code)

  .switches
    svg
      flex: none
      width: 18px
      height: 18px
      fill: var(--ui-text-muted)

    strong
      flex: 1

    i
      flex: none
      width: 42px
      height: 24px
      padding: 3px
      border-radius: var(--ui-radius-panel)
      background-color: var(--ui-grey-6)

      &::before
        content: ""
        display: block
        width: 18px
        height: 18px
        border-radius: var(--ui-radius-small)
        background-color: var(--ui-on-colour)

      &.on
        background-color: var(--ui-blue)

        &::before
          background-color: var(--ui-on-blue)
          transform: translateX(18px)

  .tall
    flex-direction: column

    .text
      flex: none

  .picture
    position: relative
    flex: 1
    min-height: 220px
    overflow: hidden
    border-radius: var(--ui-radius-panel)

    img
      position: absolute
      inset: 0
      width: 100%
      height: 100%
      object-fit: cover

    .after
      clip-path: inset(0 0 0 50%)

    &::after
      content: ""
      position: absolute
      top: 0
      bottom: 0
      left: 50%
      border-left: 2px solid var(--ui-on-colour)

    code
      position: absolute
      left: 50%
      bottom: var(--ui-space-3)
      z-index: 1
      padding: 3px var(--ui-space-2)
      transform: translateX(-50%)
      white-space: nowrap
      border-radius: var(--ui-radius)
      background-color: var(--ui-grey-1)
      color: var(--ui-text)
      font: var(--ui-type-code)

  .minecraft
    align-items: flex-end

  .head
    flex: none
    width: 64px
    height: 64px
    border-radius: var(--ui-radius)
    background-size: 512px 512px
    background-position: -64px -64px
    image-rendering: pixelated

  @media (max-width: 1000px)
    .bento
      grid-template-columns: repeat(2, minmax(0, 1fr))
      grid-template-areas: "moderation moderation" "images server" "utility fun" "minecraft minecraft"

    .server
      flex-direction: column
      align-items: stretch
      gap: var(--ui-space-5)

      .switches
        flex: none

  @media (max-width: 767px)
    .bento
      grid-template-columns: minmax(0, 1fr)
      grid-template-areas: "moderation" "images" "server" "utility" "fun" "minecraft"
      gap: var(--ui-space-3)

    .tile
      padding: var(--ui-space-5)

    .wide
      flex-direction: column
      align-items: stretch
      gap: var(--ui-space-5)

    .records, .switches
      flex: none

    .picture
      flex: none
      height: 260px
</style>
