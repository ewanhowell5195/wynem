<script setup>
  import { ref, onMounted, onBeforeUnmount } from "vue"
  import { vPopupable } from "popupable-vue"
  import Markdown from "./Markdown.vue"
  import DiscordButton from "./DiscordButton.vue"
  import { altFor } from "./alts.js"

  const props = defineProps({ item: Object })

  const text = ref()
  const oneLine = ref(false)
  let observer

  function measure() {
    const walker = document.createTreeWalker(text.value, NodeFilter.SHOW_TEXT)
    const range = document.createRange()
    let tallest = 0
    while (walker.nextNode()) {
      range.selectNodeContents(walker.currentNode)
      for (const rect of range.getClientRects()) tallest = Math.max(tallest, rect.height)
    }
    oneLine.value = text.value.offsetHeight < tallest * 1.5
  }

  onMounted(() => {
    if (!props.item.button) return
    observer = new ResizeObserver(measure)
    observer.observe(text.value)
  })
  onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div class="cv2-section" :class="{ row: oneLine }">
    <div v-if="item.button" class="cv2-section-accessory"><DiscordButton :data="item.button" /></div>
    <img v-else-if="item.thumbnail" class="cv2-section-accessory cv2-section-thumbnail" :src="item.thumbnail" :alt="altFor(item.thumbnail)" v-popupable="{ noUpscale: true }">
    <div ref="text" class="cv2-section-text">
      <Markdown v-for="entry of [item.text].flat()" class="cv2-text" :text="entry" />
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .cv2-section
    display: flow-root

    &.row
      display: flex
      align-items: center
      gap: 12px

      .cv2-section-accessory
        order: 1
        margin: 0

      .cv2-section-text
        flex: 1
        min-width: 0

  .cv2-section-accessory
    float: right
    margin: 0 0 4px 12px

  .cv2-section-thumbnail
    width: 85px
    height: 85px
    margin-bottom: 0
    border-radius: 8px
    object-fit: cover
    cursor: pointer

  .cv2-text
    white-space: pre-wrap
    overflow-wrap: anywhere

    & + &
      margin-top: 4px
</style>
