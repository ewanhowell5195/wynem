<script setup>
  import Icon from "./Icon.js"

  defineProps({ groups: Array, search: String })
</script>

<template>
  <div class="context-menu dc">
    <div v-if="search" class="group"><div class="search"><Icon name="search" />{{ search }}</div></div>
    <div v-for="(group, index) in groups" :key="index" class="group">
      <div v-if="group.title" class="title">{{ group.title }}</div>
      <div v-for="item in group.items" :key="item.label" class="item" :class="{ active: item.active }">
        <img v-if="item.app" src="/assets/images/logo/logo.webp" alt="">
        <Icon v-else :name="item.icon" />
        <span>{{ item.label }}</span>
        <Icon v-if="item.end" class="end" :name="item.end" />
      </div>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .context-menu
    min-width: 170px
    padding: 8px
    border: 1px solid var(--dc-border)
    border-radius: 8px
    background-color: var(--dc-menu)
    box-shadow: 0 12px 24px rgba(0, 0, 0, .24)
    font-size: 14px
    font-weight: 500
    line-height: 18px
    white-space: nowrap
    user-select: none

  .group + .group
    margin-top: 8px
    padding-top: 8px
    border-top: 1px solid var(--dc-border)

  .title
    padding: 8px
    color: var(--dc-text-muted)
    line-height: 20px

  .item
    display: flex
    align-items: center
    padding: 8px
    border-radius: 4px

    &.active
      background-color: var(--dc-secondary-hover)

    span
      flex: 1

  img, svg
    flex: none
    width: 20px
    height: 20px
    margin-right: 8px
    fill: var(--dc-text-soft)

  img
    border-radius: 50%

  .end
    margin: 0 0 0 8px

  .search
    display: flex
    align-items: center
    padding: 6px
    border: 1px solid var(--dc-border-strong)
    border-radius: 8px
    background-color: var(--dc-surface)
    color: var(--dc-text-muted)
    font-weight: 400

    svg
      width: 16px
      height: 16px
      fill: currentColor
</style>
