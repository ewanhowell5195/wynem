<script setup>
  import { ref, reactive, onMounted } from "vue"
  import FeatureTabs from "./FeatureTabs.vue"
  import DiscordMock from "./discord/DiscordMock.vue"
  import Markdown from "./discord/Markdown.vue"
  import { scrollToView } from "../lib/view.js"

  const props = defineProps({
    blocks: Array,
    feature: String,
    view: Array,
    path: { type: Array, default: () => [] },
    depth: { type: Number, default: 0 }
  })

  const section = ref()
  const copied = reactive({})
  const timeouts = {}

  function copyLink(i) {
    clearTimeout(timeouts[i])
    navigator.clipboard.writeText(`${location.href.split("?")[0]}?view=${props.path.concat(i).join()}`)
    copied[i] = true
    timeouts[i] = setTimeout(() => copied[i] = false, 2000)
  }

  onMounted(() => scrollToView(section.value.children, props.path, props.view))
</script>

<template>
  <div class="section" ref="section">
    <template v-for="(block, i) of blocks">
      <Markdown v-if="typeof block === 'string'" class="text" :text="block" />
      <div v-else-if="block.type === 'heading'" class="heading" :class="{ copied: copied[i] }" @click="copyLink(i)" v-html="block.text"></div>
      <table v-else-if="block.type === 'tablelist'" class="tablelist">
        <tr v-for="row of block.rows">
          <Markdown v-for="cell of row" tag="td" :text="cell" />
        </tr>
      </table>
      <img v-else-if="block.type === 'image'" class="feature-image" :src="`/assets/images/features/${feature}/${block.name}.webp`" :style="{ maxHeight: `${block.height ?? 256}px` }" data-popupable>
      <FeatureTabs v-else-if="block.type === 'tabs'" :tabs="block.tabs" :feature="feature" :view="view" :path="path.concat(i)" :depth="depth" />
      <DiscordMock v-else :block="block" :outline="!depth" />
    </template>
  </div>
</template>

<style lang="stylus" scoped>
  .feature-image
    border-radius: 8px
    max-width: 100%
    cursor: pointer
    align-self: flex-start

  .section
    display: flex
    flex-direction: column
    gap: 20px
    max-width: 100%

    :deep(img)
      object-position: left

      &:not(.embed-thumbnail img):not(.cv2-gallery-row img)
        object-fit: contain

  .heading
    font-size: 2rem
    font-weight: 700
    text-shadow: -3px 3px 1px var(--color-text-shadow)
    margin-top: 20px
    cursor: pointer
    display: flex
    align-items: center

    &.copied::after
      content: "Copied!"
      margin-left: 10px
      font-size: 1rem
      opacity: 0.5
      margin-top: 4px

  .text
    white-space: pre-wrap
    line-height: 24px

  .tablelist
    td
      white-space: pre-wrap
      line-height: 24px

    td:not(:last-child)
      padding-right: 16px

    td:first-child
      font-weight: 600
      white-space: nowrap !important
      display: list-item
      list-style: inside
</style>
