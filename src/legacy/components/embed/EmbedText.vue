<script setup>
  import { ref, computed, watch, nextTick, onMounted } from "vue"
  import Markdown from "../discord/Markdown.vue"
  import PlaceholderMenu from "../ui/PlaceholderMenu.vue"
  import { insertText } from "../../lib/insert.js"

  const props = defineProps({ field: Object, label: String, placeholder: String, plain: Boolean, invalid: Boolean, hint: String })

  const text = defineModel({ type: String })
  const container = ref()
  const area = ref()
  const editing = ref(false)

  const multiline = props.field.input === "longText"
  const nearLimit = computed(() => text.value.length > props.field.maxLength * .8)

  function resize() {
    if (!area.value) return
    area.value.style.height = "0"
    area.value.style.height = `${area.value.scrollHeight}px`
  }

  async function edit() {
    editing.value = true
    await nextTick()
    area.value.focus({ preventScroll: true })
    area.value.setSelectionRange(text.value.length, text.value.length)
  }

  function onInput(e) {
    text.value = multiline ? e.target.value : e.target.value.replace(/\n/g, " ")
  }

  function onEnter(e) {
    if (multiline) return
    e.preventDefault()
    area.value.blur()
  }

  function onFocusOut(e) {
    if (container.value.contains(e.relatedTarget)) return
    requestAnimationFrame(() => {
      if (!container.value?.contains(document.activeElement)) editing.value = false
    })
  }

  watch([text, editing], resize, { flush: "post" })
  onMounted(resize)
</script>

<template>
  <div class="embed-text" :class="{ editing, invalid, filled: !!text, empty: !text && !editing }" ref="container" @focusout="onFocusOut">
    <textarea v-if="editing" ref="area" rows="1" :value="text" :placeholder="placeholder ?? label" :maxlength="field.maxLength" :aria-label="label" @input="onInput" @keydown.enter="onEnter"></textarea>
    <div v-else-if="!text" class="blank" tabindex="0" role="textbox" :aria-label="label" @focus="edit">{{ placeholder ?? label }}</div>
    <div v-else class="shown" tabindex="0" role="textbox" :aria-label="label" @focus="edit">
      <template v-if="plain">{{ text }}</template>
      <Markdown v-else untrusted :text="text" :placeholders="field.placeholders" />
    </div>
    <div v-if="editing && (field.placeholders || nearLimit)" class="tools" @mousedown.prevent>
      <span v-if="nearLimit" class="count">{{ text.length }} / {{ field.maxLength }}</span>
      <PlaceholderMenu v-if="field.placeholders" :items="field.placeholders" :hint="hint" @insert="insertText(area, $event)" />
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  @import "../../styles/dashed.styl"

  .embed-text
    position: relative
    flex: 1
    min-width: 0
    margin: -2px -4px
    padding: 2px 4px
    border-radius: 4px
    cursor: text
    transition: box-shadow .1s

    &:hover
      box-shadow: 0 0 0 1px var(--dc-border-checkbox)

    &.editing
      box-shadow: 0 0 0 2px var(--dc-blurple)

    &.invalid:not(.editing)
      box-shadow: 0 0 0 2px var(--dc-required)

    &.filled:not(.editing)
      flex: 0 1 auto

    &.empty
      flex: 0 1 auto
      box-sizing: border-box
      width: fit-content
      min-width: 40px
      max-width: 100%
      margin: 1px 0
      padding: 1px 7px
      color: var(--dc-text-faint)
      font-weight: 400
      cursor: pointer
      user-select: none
      transition: color .1s

      &:hover
        color: var(--dc-text-soft)

    &.empty:not(.invalid)
      dashed-outline()
      box-shadow: none

  textarea
    display: block
    width: 100%
    padding: 0
    border: none
    outline: none
    resize: none
    overflow: hidden
    background: none
    color: inherit
    font: inherit
    letter-spacing: inherit

    &::placeholder
      color: var(--dc-text-faint)
      font-weight: 400

  .embed-text .blank
    overflow: hidden
    outline: none
    white-space: nowrap
    text-overflow: ellipsis

  .shown
    outline: none

    :deep(a)
      pointer-events: none

  .tools
    position: absolute
    top: calc(100% + 6px)
    right: -4px
    z-index: 3
    display: flex
    align-items: center
    gap: 8px
    padding: 4px
    border: 2px solid var(--color-grey-lighter)
    border-radius: 8px
    background-color: var(--color-grey)
    box-shadow: 0 6px 12px var(--color-shadow)
    color: var(--color-text-white)
    font-size: 1rem
    font-weight: 400
    line-height: normal
    white-space: nowrap
    cursor: default

  .count
    padding: 0 4px
    font-size: .85rem
    color: var(--dc-text-faint)
    user-select: none
</style>
