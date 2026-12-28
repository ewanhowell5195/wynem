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
      <Icon name="chevron" />
    </div>
    <div class="cv2-collapsible-content"><ComponentItems :items="entry.components" /></div>
  </div>
</template>

<style lang="stylus" scoped>
  .cv2-collapsible-item
    padding: 8px 0
    border-bottom: 1px solid var(--dc-border)

    &:first-child
      padding-top: 0

    &:last-child
      padding-bottom: 0
      border-bottom: none

  .cv2-collapsible-header
    display: flex
    align-items: center
    justify-content: space-between
    gap: 8px
    cursor: pointer
    user-select: none

    > div
      min-width: 0

    svg
      width: 18px
      height: 18px
      flex-shrink: 0
      fill: var(--color-text-white)
      transform: rotate(-90deg)
      transition: transform .2s ease-out

  .cv2-collapsible-label
    font-size: 14px
    font-weight: 500
    line-height: 18px
    color: var(--dc-text)

  .cv2-collapsible-description
    color: var(--dc-text-muted)
    font-size: 12px
    line-height: 16px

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
