<script setup>
  import { ref, nextTick } from "vue"
  import Icon from "../components/Icon.js"
  import { fillBotName } from "../lib/botName.js"
  import { usePopout } from "../lib/popout.js"

  defineProps({ items: Array, wide: Boolean, hint: { type: String, default: "Placeholders are filled in when the message is sent" } })
  const emit = defineEmits(["insert"])

  const root = ref()
  const button = ref()
  const menu = ref()
  const shift = ref(0)

  const { open, upwards, space, show, close } = usePopout(root, button)

  async function toggle() {
    if (open.value) return close()
    shift.value = 0
    show()
    await nextTick()
    shift.value = Math.max(0, 12 - menu.value.getBoundingClientRect().left)
  }

  function insert(item) {
    open.value = false
    emit("insert", `{{${item.name}}}`)
  }

  function onEscape(e) {
    if (!open.value) return
    e.preventDefault()
    e.stopPropagation()
    close()
  }

  function onFocusOut(e) {
    if (e.relatedTarget && !root.value.contains(e.relatedTarget)) open.value = false
  }
</script>

<template>
  <span class="placeholders" :class="{ wide }" ref="root" @keydown.esc="onEscape" @focusout="onFocusOut">
    <button ref="button" type="button" class="open" :class="{ active: open }" title="Insert a placeholder" aria-label="Insert a placeholder" :aria-expanded="open" @click="toggle"><Icon name="placeholder" /></button>
    <span v-if="open" ref="menu" class="menu ui-level-3" :class="{ above: upwards }" :style="{ maxHeight: `${Math.max(140, Math.min(300, space))}px`, translate: `${shift}px` }">
      <span class="hint">{{ hint }}</span>
      <span class="options">
        <button v-for="item in items" :key="item.name" type="button" class="option" @click="insert(item)">
          <strong>{{ item.name }}</strong>
          <small>{{ fillBotName(item.description) }}</small>
        </button>
      </span>
    </span>
  </span>
</template>

<style lang="stylus" scoped>
  @import "./menu.styl"

  .placeholders
    position: relative
    display: block
    flex: none

  .open
    display: flex
    align-items: center
    justify-content: center
    width: 28px
    height: 28px
    padding: 0
    border: none
    border-radius: var(--ui-radius-small)
    background-color: var(--ui-button-hover)
    color: var(--ui-text-soft)
    cursor: pointer
    user-select: none
    transition: background-color var(--ui-speed), color var(--ui-speed)

    &:hover, &.active
      background-color: var(--ui-blue)
      color: var(--ui-on-blue)

    &:focus-visible
      outline: none
      box-shadow: 0 0 0 3px var(--ui-blue-ring)

    svg
      width: 18px
      height: 18px
      fill: currentColor

  .menu
    popover()
    top: calc(100% + 14px)
    left: auto
    display: flex
    flex-direction: column
    width: 300px
    max-width: calc(100vw - 24px)

    &.above
      top: auto
      bottom: calc(100% + 14px)

  .wide
    position: static

    .menu
      top: calc(100% + 9px)
      left: -1px
      right: -1px
      width: auto
      max-width: none

      &.above
        top: auto
        bottom: calc(100% + 9px)

  .hint
    flex: none
    padding: var(--ui-space-2) var(--ui-space-3)
    border-bottom: 1px solid var(--ui-line-strong)
    color: var(--ui-text-muted)
    font: var(--ui-type-small)
    user-select: none

  .options
    menu-options()

  .option
    display: block
    flex: none
    padding: 6px var(--ui-space-2)
    border: none
    border-radius: var(--ui-radius-small)
    outline: none
    background: none
    color: var(--ui-text)
    text-align: left
    cursor: pointer
    user-select: none

    &:hover, &:focus-visible
      background-color: var(--ui-field)

  strong
    display: block
    font: var(--ui-type-strong)

  small
    font: var(--ui-type-small)
    color: var(--ui-text-muted)
</style>
