<script setup>
  import Icon from "../Icon.js"
  import Link from "../Link.vue"
  import ServerIcon from "./ServerIcon.vue"

  defineProps({ title: String, back: String, backName: String, server: Object })
</script>

<template>
  <Link class="back" :to="back"><Icon name="arrow_left" /><span>{{ backName }}</span></Link>
  <div class="heading">
    <ServerIcon v-if="server" :server="server" large />
    <h1>{{ title }}</h1>
  </div>
</template>

<style lang="stylus" scoped>
  .back
    display: inline-flex
    align-items: center
    gap: 8px
    max-width: 100%
    margin-top: 12px
    padding: 8px 14px 8px 10px
    box-sizing: border-box
    border-radius: 8px
    background-color: var(--color-grey-light)
    color: var(--color-text-white)
    font-weight: 700
    text-decoration: none
    user-select: none
    transition: background-color .15s

    &:hover
      background-color: var(--color-grey-lighter)

    span
      white-space: nowrap
      overflow: hidden
      text-overflow: ellipsis

    svg
      width: 18px
      height: 18px
      flex-shrink: 0
      fill: currentColor

  .heading
    display: flex
    align-items: center
    gap: 20px
    margin-top: 20px

  h1
    margin: 0
    min-width: 0
    min-height: 1.2em
    font-size: 2.5rem
    text-shadow: -4px 4px 1px var(--color-text-shadow)
    overflow-wrap: anywhere

  @media only screen and (max-width: 768px)
    h1
      font-size: 2rem
</style>
