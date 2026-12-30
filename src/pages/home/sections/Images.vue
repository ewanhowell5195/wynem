<script setup>
  import { computed, shallowRef, watch } from "vue"
  import Icon from "../../../components/Icon.js"
  import Link from "../../../components/Link.vue"
  import Button from "../../../kit/Button.vue"
  import SectionHead from "../SectionHead.vue"
  import { images } from "../data.js"
  import CopyCommand from "../CopyCommand.vue"

  const samples = [
    { id: "fjord", src: images.fjord, alt: "A fjord seen from a cliff" },
    { id: "canyon", src: images.canyon, alt: "Red rocks at sunset" },
    { id: "waterfall", src: images.waterfall, alt: "A waterfall in a forest" }
  ]

  const effects = [
    { id: "original", label: "Original" },
    { id: "hueshift", label: "Hue shift", path: "imagefilter/hueshift", output: true },
    { id: "blockify", label: "Blockify", path: "imagefun/blockify", output: true },
    { id: "jpegify", label: "Jpegify", path: "imagefun/jpegify", output: true },
    { id: "twist", label: "Twist", path: "imagedistortions/twist", options: "degrees:270", output: true },
    { id: "waaw", label: "Waaw", path: "image/mirroring/waaw", output: true },
    { id: "addtext", label: "Add text", path: "imagetext/addtext", options: "text:Wish you were here", output: true },
    { id: "rotate", label: "Rotate", path: "imagemanipulation/rotate" }
  ]

  const output = (item, effect) => `/assets/images/home/effects/${item.id}_${effect.id}.webp`

  const sample = shallowRef(samples[0])
  const effect = shallowRef(effects[0])
  const loaded = new Set()

  const picture = computed(() => effect.value.output ? { key: `${sample.value.id}-${effect.value.id}`, src: output(sample.value, effect.value), alt: `${sample.value.alt}, after the ${effect.value.label.toLowerCase()} command` } : { key: sample.value.id, src: sample.value.src, alt: sample.value.alt })
  const shown = shallowRef(picture.value)

  watch(picture, async next => {
    const image = new Image()
    image.src = next.src
    await image.decode()
    if (picture.value === next) shown.value = next
  })

  function preload() {
    if (loaded.has(sample.value)) return
    loaded.add(sample.value)
    for (const item of effects) if (item.output) new Image().src = output(sample.value, item)
  }

  function pick(item) {
    sample.value = item
    preload()
  }
</script>

<template>
  <section class="home-section">
    <div class="frame-column">
      <div class="intro">
        <SectionHead label="Image editing" title="Try some image commands" text="They work on attachments, avatars, emojis, and stickers. If you do not give an image, Wynem uses the last one in the channel." />
        <Button to="/commands/slash">View commands</Button>
      </div>
      <div class="demo ui-level-2" @pointerenter="preload" @focusin="preload">
        <div class="stage">
          <div class="picture" :class="effect.id"><Transition name="fade" :duration="250"><img :key="shown.key" :src="shown.src" :alt="shown.alt"></Transition></div>
          <div class="samples" role="group" aria-label="Sample image">
            <button v-for="item in samples" :key="item.id" type="button" class="sample" :class="{ active: item === sample }" :aria-pressed="item === sample" :aria-label="item.alt" @click="pick(item)"><img :src="item.src" alt=""></button>
          </div>
        </div>
        <div class="command">
          <CopyCommand v-if="effect.path" plain :command="`/${effect.path.replaceAll('/', ' ')}${effect.options ? ` ${effect.options}` : ''}`" />
          <span v-else class="hint">Pick an effect to see its command</span>
          <Link v-if="effect.path" class="more" :to="`/commands/slash/${effect.path}`">View command<Icon name="arrow_right" /></Link>
        </div>
        <div class="effects" role="group" aria-label="Effect">
          <button v-for="item in effects" :key="item.id" type="button" class="effect" :class="{ active: item === effect }" :aria-pressed="item === effect" @click="effect = item">{{ item.label }}</button>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="stylus" scoped>
  .frame-column
    display: grid
    grid-template-columns: minmax(0, 5fr) minmax(0, 6fr)
    align-items: center
    gap: var(--ui-space-8) var(--ui-space-9)

  .section-head
    margin-bottom: var(--ui-space-6)

  .demo
    container-type: inline-size
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-surface)

  .stage
    position: relative
    display: flex
    align-items: center
    justify-content: center
    margin: var(--ui-space-3) var(--ui-space-3) 0
    padding: var(--ui-space-4) 0
    border-radius: var(--ui-radius)
    background-color: var(--ui-grey-1)
    overflow: hidden

  .picture
    width: unquote("min(calc(100% - var(--ui-space-11)), 560px)")
    position: relative
    aspect-ratio: 16 / 9
    transition: transform .25s

    img
      position: absolute
      top: 0
      left: 0
      display: block
      width: 100%
      height: 100%
      object-fit: contain

  .fade-enter-active
    z-index: 1
    transition: opacity .25s

  .fade-enter-from
    opacity: 0

  .rotate
    transform: rotate(90deg) scale(.5625)

  .samples
    position: absolute
    top: var(--ui-space-3)
    right: var(--ui-space-3)
    display: flex
    flex-direction: column
    gap: var(--ui-space-2)

  .sample
    width: 38px
    height: 38px
    padding: 0
    border: 2px solid transparent
    border-radius: var(--ui-radius)
    background: none
    opacity: .55
    overflow: hidden
    cursor: pointer
    user-select: none
    transition: opacity var(--ui-speed), border-color var(--ui-speed)

    img
      display: block
      width: 100%
      height: 100%
      object-fit: cover

    &:hover
      opacity: 1

    &:focus-visible
      outline: none
      box-shadow: 0 0 0 3px var(--ui-blue-ring)

    &.active
      border-color: var(--ui-blue)
      opacity: 1

  .command
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: var(--ui-space-1) var(--ui-space-3)
    min-height: 52px
    padding: var(--ui-space-3) var(--ui-space-4)
    border-bottom: 1px solid var(--ui-line)

  .hint
    color: var(--ui-text-faint)
    font: var(--ui-type-small)

  .more
    display: inline-flex
    align-items: center
    gap: var(--ui-space-1)
    margin-left: auto
    color: var(--ui-blue-text)
    font: var(--ui-type-small)
    font-weight: 500
    text-decoration: none
    white-space: nowrap
    user-select: none

    &:hover
      text-decoration: underline

    svg
      width: 16px
      height: 16px
      fill: currentColor

  .effects
    display: grid
    grid-template-columns: repeat(8, minmax(0, 1fr))
    gap: var(--ui-space-2)
    padding: var(--ui-space-4)

  .effect
    height: var(--ui-control-small)
    padding: 0 var(--ui-space-1)
    border: none
    border-radius: var(--ui-radius)
    background-color: var(--ui-button)
    color: var(--ui-text-soft)
    font: var(--ui-type-small)
    font-weight: 500
    cursor: pointer
    user-select: none
    transition: background-color var(--ui-speed), color var(--ui-speed), box-shadow var(--ui-speed)

    &:hover
      background-color: var(--ui-button-hover)
      color: var(--ui-text)

    &:focus-visible
      outline: none
      box-shadow: 0 0 0 3px var(--ui-blue-ring)

    &.active
      background-color: var(--ui-blue)
      color: var(--ui-on-blue)

  @container (max-width: 640px)
    .effects
      grid-template-columns: repeat(4, minmax(0, 1fr))

  @media (max-width: 900px)
    .frame-column
      grid-template-columns: minmax(0, 1fr)

  @media (max-width: 560px)
    .stage
      padding: var(--ui-space-3) 0 calc(38px + var(--ui-space-3) * 2)

    .picture
      width: calc(100% - var(--ui-space-6))

    .samples
      top: auto
      right: auto
      bottom: var(--ui-space-3)
      left: 50%
      flex-direction: row
      transform: translateX(-50%)
</style>
