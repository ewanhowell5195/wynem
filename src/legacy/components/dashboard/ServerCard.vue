<script setup>
  import Icon from "../Icon.js"
  import Link from "../Link.vue"
  import ServerIcon from "./ServerIcon.vue"
  import { inviteBot } from "../../lib/utils.js"

  defineProps({ server: Object })
</script>

<template>
  <component :is="server.invite ? 'a' : Link" class="server" v-bind="server.invite ? { href: server.invite, target: '_blank', onClick: inviteBot } : { to: `/dashboard/${server.id}` }">
    <ServerIcon :server="server" />
    <div class="name">{{ server.name }}</div>
    <Icon :name="server.invite ? 'add' : 'arrow_right'" />
  </component>
</template>

<style lang="stylus" scoped>
  .server
    display: flex
    align-items: center
    gap: 12px
    background-color: var(--color-grey-light)
    box-shadow: var(--box-shadow)
    padding: 12px
    color: var(--color-text-white)
    text-decoration: none
    border-radius: 10px
    user-select: none
    border: 2px solid transparent
    transition: border-color .15s, transform .15s

    &:hover
      border-color: var(--color-blue)
      transform: translateY(-3px)

    svg
      width: 24px
      height: 24px
      flex-shrink: 0
      fill: var(--color-text-white)
      opacity: .6

  .name
    flex: 1
    min-width: 0
    font-size: 1.2rem
    font-weight: 700
    text-shadow: var(--text-shadow)
    overflow: hidden
    overflow-wrap: anywhere
    display: -webkit-box
    -webkit-box-orient: vertical
    -webkit-line-clamp: 2
</style>
