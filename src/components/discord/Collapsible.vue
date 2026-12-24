<script setup>
  import { ref } from "vue"
  import Icon from "../Icon.js"
  import ComponentItems from "./ComponentItems.vue"

  const props = defineProps({ entry: Object })

  const expanded = ref(!!props.entry.expanded)
</script>

<template>
  <div class="cv2-collapsible-item" :class="{ expanded }">
    <div class="cv2-collapsible-header" @click="expanded = !expanded">
      <div>
        <div class="cv2-collapsible-label">{{ entry.label }}</div>
        <div v-if="entry.description" class="cv2-collapsible-description">{{ entry.description }}</div>
      </div>
      <Icon name="drop" />
    </div>
    <div class="cv2-collapsible-content"><ComponentItems :items="entry.components" /></div>
  </div>
</template>

<style lang="stylus" scoped>
  .cv2-collapsible-item + .cv2-collapsible-item
    border-top: 1px solid var(--dc-border-strong)
    margin-top: 8px
    padding-top: 8px

  .cv2-collapsible-header
    display: flex
    align-items: center
    justify-content: space-between
    gap: 12px
    cursor: pointer
    user-select: none

    > div
      min-width: 0

    svg
      width: 22px
      height: 22px
      flex-shrink: 0
      fill: var(--dc-text)
      transform: rotate(-90deg)
      transition: transform .15s

  .cv2-collapsible-label
    font-weight: 600

  .cv2-collapsible-description
    color: var(--dc-text-muted)
    font-size: 12px
    line-height: 16px
    white-space: nowrap
    overflow: hidden
    text-overflow: ellipsis

  .cv2-collapsible-content
    display: none
    flex-direction: column
    gap: 8px
    padding-top: 8px

  .cv2-collapsible-item.expanded
    .cv2-collapsible-content
      display: flex

    .cv2-collapsible-header svg
      transform: none
</style>
