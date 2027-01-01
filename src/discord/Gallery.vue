<script setup>
  import { computed, reactive } from "vue"
  import { vPopupable, vPopupableGroup } from "popupable-vue"
  import { altFor } from "./alts.js"

  const props = defineProps({ images: Array })

  const revealed = reactive({})

  const makeRow = (images, height) => ({ images, style: { gridTemplateColumns: `repeat(${images.length}, 1fr)`, gridTemplateRows: "minmax(0, 1fr)", height: `${height}px` } })

  const rows = computed(() => {
    const images = props.images.map((image, id) => Object.assign({ id }, typeof image === "string" ? { url: image } : image))
    if (images.length === 1) return [{ images, single: true }]
    if (images.length === 3) {
      images[0].style = { gridRow: "1 / 3" }
      return [{ images, style: { gridTemplateColumns: "2fr 1fr", gridTemplateRows: "repeat(2, minmax(0, 1fr))", height: "350px" } }]
    }
    if (images.length === 4) return [makeRow(images.slice(0, 2), 173), makeRow(images.slice(2), 173)]
    const rows = []
    if (images.length % 3) rows.push(makeRow(images.splice(0, 2), 280))
    while (images.length) rows.push(makeRow(images.splice(0, 3), 197))
    return rows
  })
</script>

<template>
  <div class="cv2-gallery" v-popupable-group="images.length > 1 ? { noUpscale: true } : false">
    <div v-for="row of rows" class="cv2-gallery-row" :class="{ 'cv2-gallery-single': row.single }" :style="row.style">
      <template v-for="image of row.images">
        <div v-if="image.spoiler" class="cv2-spoiler" :class="{ revealed: revealed[image.id] }" :style="image.style" @click="revealed[image.id] = true">
          <img :src="image.url" :alt="altFor(image.url)" v-popupable="{ noUpscale: true, disabled: !revealed[image.id] }">
          <div class="cv2-spoiler-pill">Spoiler</div>
        </div>
        <img v-else :src="image.url" :alt="altFor(image.url)" :style="image.style" v-popupable="{ noUpscale: true }">
      </template>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .cv2-gallery
    border-radius: 8px
    overflow: hidden
    display: flex
    flex-direction: column
    gap: 4px

  .cv2-gallery-row
    display: grid
    gap: 4px
    width: 600px
    max-width: 100%

    img
      width: 100%
      height: 100%
      object-fit: cover
      border-radius: 2px
      cursor: pointer
      display: block

  .cv2-gallery-single
    width: auto
    max-height: 350px

    img
      max-height: 350px
      height: auto
      width: auto
      max-width: 100%
      border-radius: 8px

  .cv2-spoiler
    position: relative
    overflow: hidden
    background-color: var(--dc-spoiler)
    border-radius: 2px
    cursor: pointer

    img
      filter: blur(44px)
      transition: filter .1s

    &:hover
      background-color: var(--dc-spoiler-hover)

      .cv2-spoiler-pill
        background-color: rgba(0, 0, 0, 0.88)
        color: #FFF

    &.revealed
      background-color: transparent

      img
        filter: none

      .cv2-spoiler-pill
        display: none

  .cv2-spoiler-pill
    position: absolute
    top: 50%
    left: 50%
    transform: translate(-50%, -50%)
    padding: 8px 12px
    border-radius: 20px
    background-color: rgba(0, 0, 0, 0.6)
    color: #E4E4E6
    font-size: 15px
    font-weight: 600
    line-height: 15px
    letter-spacing: .5px
    text-transform: uppercase
    user-select: none
</style>
