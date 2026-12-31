<script setup>
  import Icon from "../components/Icon.js"
  import Link from "../components/Link.vue"
  import Avatar from "../kit/Avatar.vue"
  import { pathTo } from "./paths.js"

  defineProps({ server: Object, path: { type: String, default: "" } })
</script>

<template>
  <Link class="server-tile ui-level-2" :to="pathTo(server.id) + path">
    <span class="cover">
      <img v-if="server.cover || server.icon" class="background" :class="{ real: server.cover }" :src="server.cover || server.icon" loading="lazy" alt="">
      <Avatar :src="server.icon" :name="server.name" :size="72" squircle />
    </span>
    <span class="label">
      <strong>{{ server.name }}</strong>
      <Icon name="arrow_right" />
    </span>
  </Link>
</template>

<style lang="stylus" scoped>
  .server-tile
    display: flex
    flex-direction: column
    overflow: hidden
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-surface)
    color: var(--ui-text)
    text-decoration: none
    user-select: none
    transition: background-color var(--ui-speed), box-shadow var(--ui-speed)

    &:hover
      background-color: var(--ui-field)

      .background
        opacity: .75

      .real
        opacity: 1

      .cover > :last-child
        scale: 1.06

      svg
        fill: var(--ui-text)

    &:focus-visible
      outline: none
      box-shadow: 0 0 0 3px var(--ui-blue-ring)

  .cover
    position: relative
    display: flex
    align-items: center
    justify-content: center
    height: 128px
    overflow: hidden
    background-color: var(--ui-blue-tint)

    > :last-child
      position: relative
      transition: scale var(--ui-speed)

  .background
    position: absolute
    inset: -24px
    width: calc(100% + 48px)
    height: calc(100% + 48px)
    object-fit: cover
    filter: blur(16px)
    opacity: .5
    transition: opacity var(--ui-speed)

  .real
    inset: -6px
    width: calc(100% + 12px)
    height: calc(100% + 12px)
    filter: blur(3px)
    opacity: .8

  .label
    display: flex
    flex: 1
    align-items: center
    gap: var(--ui-space-3)
    padding: var(--ui-space-4)

  strong
    display: -webkit-box
    flex: 1
    min-width: 0
    overflow: hidden
    font: var(--ui-type-strong)
    overflow-wrap: anywhere
    -webkit-box-orient: vertical
    -webkit-line-clamp: 2

  svg
    flex: none
    width: 18px
    height: 18px
    fill: var(--ui-text-faint)
    transition: fill var(--ui-speed)

  @media (max-width: 519px)
    .cover
      height: 104px

    .label
      padding: var(--ui-space-3)

    svg
      display: none
</style>
