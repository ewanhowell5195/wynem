<script setup>
  import { computed } from "vue"
  import Icon from "../components/Icon.js"
  import Menu from "../kit/Menu.vue"
  import { pathTo, root } from "./paths.js"
  import ServerIcon from "./ServerIcon.vue"

  const MANY = 8

  const props = defineProps({ target: Object, targets: Array, section: String })

  const items = computed(() => props.targets.map(server => ({ id: server.id, label: server.name, to: pathTo(server.id, props.section), checked: server.id === props.target.id, server })))
  const footer = [{ label: "All servers", to: root, icon: "grid" }]
</script>

<template>
  <Menu fill :items="items" :footer="footer" :searchable="items.length > MANY" placeholder="Search servers..." empty="No servers matched your search">
    <template #trigger="{ toggle, open }">
      <button type="button" class="control" :class="{ open }" aria-haspopup="menu" :aria-expanded="open" title="Switch server" @click="toggle">
        <ServerIcon :server="target" small />
        <span class="name">{{ target.name }}</span>
        <Icon name="chevron" />
      </button>
    </template>
    <template #start="{ item }">
      <ServerIcon v-if="item.server" :server="item.server" small />
      <span v-else class="icon"><Icon :name="item.icon" /></span>
    </template>
  </Menu>
</template>

<style lang="stylus" scoped>
  @import "../kit/control.styl"

  .control
    gap: var(--ui-space-3)
    height: 48px
    padding: 0 var(--ui-space-3) 0 10px
    text-align: left
    cursor: pointer
    user-select: none

    > svg
      transition: transform var(--ui-speed)

    &.open > svg
      transform: rotate(180deg)

  .name
    flex: 1
    min-width: 0
    overflow: hidden
    font-weight: 600
    text-overflow: ellipsis
    white-space: nowrap

  .icon
    display: flex
    justify-content: center
    width: 28px

    svg
      width: 18px
      height: 18px
      fill: currentColor
</style>
