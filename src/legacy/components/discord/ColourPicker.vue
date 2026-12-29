<script setup>
  import { ref, watch, nextTick } from "vue"
  import Icon from "../Icon.js"
  import { onClickOutside } from "../../lib/outside.js"

  const props = defineProps({ default: { type: String, default: null }, icon: { type: String, default: "chevron" } })

  const container = ref()
  const popout = ref()
  const input = ref()
  const open = ref(false)
  const above = ref(false)
  const hue = ref(0)
  const saturation = ref(0)
  const value = ref(0)
  const inputText = ref("000000")
  const colour = defineModel({ type: String })

  const clamp = n => Math.max(0, Math.min(n, 1))

  function getHex() {
    return [5, 3, 1].map(n => {
      const k = (n + hue.value / 60) % 6
      return Math.round((value.value - value.value * saturation.value * Math.max(0, Math.min(k, 4 - k, 1))) * 255).toString(16).padStart(2, "0")
    }).join("").toUpperCase()
  }

  function drag(e, func) {
    if (e.type === "pointerdown") e.currentTarget.setPointerCapture(e.pointerId)
    else if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    const rect = e.currentTarget.getBoundingClientRect()
    func(clamp((e.clientX - rect.left) / rect.width), clamp((e.clientY - rect.top) / rect.height))
    colour.value = inputText.value = getHex()
  }

  function moveArea(x, y) {
    saturation.value = x
    value.value = 1 - y
  }

  function moveHue(x) {
    hue.value = x * 360
  }

  function onInput() {
    const hex = inputText.value.toUpperCase()
    if (!/^[0-9A-F]{6}$/.test(hex)) return
    const [r, g, b] = hex.match(/../g).map(e => parseInt(e, 16) / 255)
    const max = Math.max(r, g, b)
    const range = max - Math.min(r, g, b)
    value.value = max
    saturation.value = max ? range / max : 0
    if (range) hue.value = 60 * (max === r ? ((g - b) / range + 6) % 6 : max === g ? (b - r) / range + 2 : (r - g) / range + 4)
    colour.value = hex
  }

  function reset() {
    hue.value = saturation.value = value.value = 0
    if (colour.value) colour.value = props.default
    inputText.value = "000000"
  }

  async function toggle() {
    open.value = !open.value
    if (!open.value) return
    above.value = false
    await nextTick()
    const field = container.value.getBoundingClientRect()
    const height = popout.value.offsetHeight + 8
    above.value = field.bottom + height > window.innerHeight && field.top - height > 0
    input.value.focus({ preventScroll: true })
  }

  watch(colour, hex => {
    if (!hex) reset()
    else if (hex !== getHex()) {
      inputText.value = hex
      onInput()
    }
  }, { immediate: true })

  onClickOutside(container, () => open.value = false)

  defineExpose({ toggle })
</script>

<template>
  <div class="embed-select-container" ref="container">
    <div class="embed-select colour-field" :class="{ active: open }" @click="toggle">
      <div class="colour-swatch" :class="{ empty: !colour }" :style="{ background: colour && `#${colour}` }"></div>
      <div class="colour-text" :class="{ placeholder: !colour }">{{ colour ? `#${colour}` : "Choose a colour" }}</div>
      <div v-if="colour && colour !== props.default" class="colour-clear" @click.stop="reset"><Icon name="close" /></div>
      <Icon :name="icon" />
    </div>
    <div v-show="open" class="colour-popout" :class="{ above }" ref="popout">
      <div class="colour-area" :style="{ backgroundColor: `hsl(${hue}, 100%, 50%)` }" @pointerdown="drag($event, moveArea)" @pointermove="drag($event, moveArea)">
        <div :style="{ left: `${saturation * 100}%`, top: `${100 - value * 100}%` }"></div>
      </div>
      <div class="colour-hue" @pointerdown="drag($event, moveHue)" @pointermove="drag($event, moveHue)">
        <div :style="{ left: `${hue / 3.6}%` }"></div>
      </div>
      <label>
        <span>#</span>
        <input v-model="inputText" ref="input" maxlength="6" spellcheck="false" @input="onInput">
      </label>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  @import "../../styles/select.styl"

  .colour-field
    display: flex
    padding: 0 10px 0 12px

    > svg
      width: 20px
      height: 20px
      flex-shrink: 0
      fill: var(--color-text-white)
      transition: transform .2s ease-out

    &.active
      outline: 2px solid var(--dc-blurple)
      outline-offset: -2px

      > svg
        transform: rotate(180deg)

  .colour-swatch
    width: 20px
    height: 20px
    flex-shrink: 0
    border-radius: 4px
    box-shadow: inset 0 0 0 1px var(--dc-border)

    &.empty
      background: linear-gradient(135deg, transparent calc(50% - 1px), var(--dc-text-muted) calc(50% - 1px), var(--dc-text-muted) calc(50% + 1px), transparent calc(50% + 1px))
      box-shadow: inset 0 0 0 1.5px var(--dc-text-muted)

  .colour-text
    flex: 1
    font-weight: 400
    line-height: 20px

    &.placeholder
      color: var(--dc-text-soft)

  .colour-clear
    width: 16px
    height: 16px
    margin-right: 2px
    flex-shrink: 0
    border-radius: 50%
    background-color: var(--dc-text-soft)
    transition: background-color .2s ease-out

    &:hover
      background-color: var(--color-text-white)

    .embed-select & svg
      display: block
      width: 12px
      height: 12px
      margin: 2px
      fill: var(--dc-popout)
      transform: none

  .colour-popout
    position: absolute
    top: calc(100% + 8px)
    left: 0
    z-index: 2
    width: 254px
    max-width: 100%
    box-sizing: border-box
    padding: 16px
    background-color: var(--dc-popout)
    border: 1px solid var(--dc-border)
    border-radius: 4px
    box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.08), 0 12px 24px rgba(0, 0, 0, 0.24)

    &.above
      top: auto
      bottom: calc(100% + 8px)

    > label
      display: flex
      align-items: center
      gap: 4px
      height: 40px
      margin-top: 24px
      padding: 0 12px 0 8px
      box-sizing: border-box
      border: 1px solid var(--dc-border-strong)
      border-radius: 8px
      background-color: var(--dc-input-bg)
      color: var(--dc-text-muted)

      &:focus-within
        border-color: var(--dc-blurple)
        outline: 2px solid var(--dc-blurple)
        outline-offset: -2px

    input
      flex: 1
      min-width: 0
      padding: 0
      border: 0
      outline: none
      background: none
      color: var(--dc-text)
      font-size: 16px

  .colour-area, .colour-hue
    position: relative
    cursor: crosshair
    user-select: none
    touch-action: none

  .colour-area
    height: 150px
    overflow: hidden
    border-radius: 3px
    background-image: linear-gradient(to top, #000, transparent), linear-gradient(to right, #FFF, transparent)

    > div
      position: absolute
      width: 4px
      height: 4px
      border-radius: 50%
      box-shadow: 0 0 0 1.5px #FFF, inset 0 0 1px 1px rgba(0, 0, 0, 0.3), 0 0 1px 2px rgba(0, 0, 0, 0.4)
      transform: translate(-2px, -2px)

  .colour-hue
    height: 8px
    margin-top: 8px
    border-radius: 3px
    background: linear-gradient(to right, #F00 0%, #FF0 17%, #0F0 33%, #0FF 50%, #00F 67%, #F0F 83%, #F00 100%)

    > div
      position: absolute
      top: -3px
      width: 8px
      height: 16px
      border-radius: 3px
      background-color: #FFF
      box-shadow: 0 0 2px rgba(0, 0, 0, 0.6)
      transform: translateX(-2px)
      cursor: ew-resize
</style>
