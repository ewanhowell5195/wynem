<script setup>
  import Icon from "../Icon.js"
  import Markdown from "./Markdown.vue"
  import DiscordButton from "./DiscordButton.vue"
  import DiscordSelect from "./DiscordSelect.vue"
  import Collapsible from "./Collapsible.vue"
  import Gallery from "./Gallery.vue"

  defineProps({ items: Array })
</script>

<template>
  <template v-for="item of items">
    <Markdown v-if="typeof item === 'string'" class="cv2-text" :text="item" />
    <div v-else-if="item.type === 'container'" class="cv2-container" :class="{ 'cv2-accent': item.accent }" :style="{ '--cv2-accent': typeof item.accent === 'string' ? item.accent : null }">
      <ComponentItems :items="item.components" />
    </div>
    <div v-else-if="item.type === 'separator'" class="cv2-separator" :class="{ large: item.large, invisible: item.line === false }"></div>
    <div v-else-if="item.type === 'section'" class="cv2-section">
      <div class="cv2-section-text" :class="{ centered: item.button }">
        <Markdown v-for="text of [item.text].flat()" class="cv2-text" :text="text" />
      </div>
      <div v-if="item.button"><DiscordButton :data="item.button" /></div>
      <img v-else-if="item.thumbnail" class="cv2-section-thumbnail" :src="item.thumbnail" data-popupable>
    </div>
    <div v-else-if="item.type === 'row'" class="cv2-buttons">
      <DiscordButton v-for="button of item.buttons" :data="button" />
    </div>
    <div v-else-if="item.type === 'collapsible'" class="cv2-collapsible">
      <Collapsible v-for="entry of item.items" :entry="entry" />
    </div>
    <DiscordSelect v-else-if="item.type === 'select'" :data="item" />
    <Gallery v-else-if="item.type === 'gallery'" :images="item.images" />
    <Gallery v-else-if="item.type === 'image'" :images="[item.url]" />
    <div v-else-if="item.type === 'file'" class="cv2-file">
      <Icon name="file" />
      <div>
        <div class="cv2-file-name">{{ item.name }}</div>
        <div class="cv2-file-size">{{ item.size }}</div>
      </div>
    </div>
  </template>
</template>

<style lang="stylus" scoped>
  .cv2-container
    display: flex
    flex-direction: column
    gap: 8px
    padding: 16px
    border-radius: 8px
    border: 1px solid var(--dc-border)
    background-color: var(--dc-surface)
    position: relative
    font-size: 14px
    line-height: 19px

    &.cv2-accent::before
      content: ""
      position: absolute
      left: 0
      top: 0
      bottom: 0
      width: 4px
      border-radius: 8px 0 0 8px
      background-color: var(--cv2-accent, var(--color-blue))

    :deep(.small)
      font-size: 12px
      line-height: 16.5px

  .cv2-text
    white-space: pre-wrap
    overflow-wrap: anywhere

  .cv2-section
    display: flex
    justify-content: space-between
    gap: 12px

  .cv2-section-text
    display: flex
    flex-direction: column
    gap: 4px
    min-width: 0

    &.centered
      justify-content: center

  .cv2-section-thumbnail
    width: 85px
    height: 85px
    border-radius: 8px
    object-fit: cover
    flex-shrink: 0
    cursor: pointer

  .cv2-separator
    border-top: 1px solid var(--dc-border-strong)

    &.large
      margin: 8px 0

    &.invisible
      border-top-color: transparent

  .cv2-buttons
    display: flex
    gap: 8px
    flex-wrap: wrap

  .cv2-collapsible
    display: flex
    flex-direction: column

  .cv2-file
    display: flex
    align-items: center
    padding: 16px
    border-radius: 8px
    border: 1px solid var(--dc-border)
    background-color: var(--dc-surface)
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.14)
    box-sizing: border-box
    width: 432px
    max-width: 100%

    > svg
      width: 30px
      height: 40px
      margin-right: 8px
      flex-shrink: 0

    > div
      min-width: 0

  .cv2-file-name
    color: var(--dc-link)
    font-size: 16px
    line-height: 20px
    white-space: nowrap
    overflow: hidden
    text-overflow: ellipsis
    cursor: pointer

    &:hover
      text-decoration: underline

  .cv2-file-size
    color: var(--dc-text-muted)
    font-size: 12px
    line-height: 16px
</style>
