<script setup>
  import { ref, computed } from "vue"
  import { highlight } from "../../lib/highlight.js"

  defineOptions({ inheritAttrs: false })
  defineProps({ invalid: Boolean, maxlength: Number })

  const code = defineModel({ type: String })
  const area = ref()

  const html = computed(() => `${highlight(code.value)}\n`)
  const lines = computed(() => code.value.split("\n").length)

  const insert = text => document.execCommand("insertText", false, text)

  function lineStart() {
    return code.value.lastIndexOf("\n", area.value.selectionStart - 1) + 1
  }

  function indentLines(remove) {
    const { selectionStart: start, selectionEnd: end } = area.value
    const from = lineStart()
    const before = code.value.slice(from, end)
    const after = remove ? before.replace(/^ {1,2}/gm, "") : before.replace(/^/gm, "  ")
    if (after === before) return
    const firstChange = remove ? before.match(/^ {0,2}/)[0].length : -2
    area.value.setSelectionRange(from, end)
    if (after) insert(after)
    else document.execCommand("delete")
    area.value.setSelectionRange(Math.max(from, start - firstChange), from + after.length)
  }

  function onKey(e) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return
    if (e.key === "Escape") area.value.blur()
    else if (e.key === "Tab") {
      e.preventDefault()
      const several = code.value.slice(area.value.selectionStart, area.value.selectionEnd).includes("\n")
      if (e.shiftKey || several) indentLines(e.shiftKey)
      else insert("  ")
    } else if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      const line = code.value.slice(lineStart(), area.value.selectionStart)
      insert(`\n${line.match(/^ */)[0]}${/[{([]\s*$/.test(line) ? "  " : ""}`)
    }
  }
</script>

<template>
  <div class="input" :class="{ invalid }">
    <div class="scroll">
      <div class="numbers" aria-hidden="true"><div v-for="line of lines">{{ line }}</div></div>
      <div class="editor">
        <pre aria-hidden="true" v-html="html"></pre>
        <textarea v-model="code" ref="area" v-bind="$attrs" :maxlength="maxlength" wrap="off" spellcheck="false" autocomplete="off" autocapitalize="off" @keydown="onKey"></textarea>
      </div>
    </div>
    <div class="count">{{ code.length }} / {{ maxlength }}</div>
  </div>
</template>

<style lang="stylus" scoped>
  @import "../../styles/input.styl"

  .input
    display: block
    height: auto
    padding: 0
    overflow: hidden

  .scroll
    display: flex
    min-height: 240px
    max-height: 560px
    overflow: auto
    font: 14px / 20px var(--font-code)

  .numbers
    position: sticky
    left: 0
    z-index: 1
    flex-shrink: 0
    height: max-content
    min-width: 24px
    min-height: 240px
    padding: 12px 8px
    box-sizing: border-box
    border-right: 2px solid var(--color-grey-lighter)
    background-color: var(--color-grey)
    text-align: right
    color: var(--color-secondary)
    user-select: none

  .editor
    position: relative
    flex: 1 0 auto
    height: max-content
    min-height: 240px

  pre, textarea
    margin: 0
    padding: 12px
    box-sizing: border-box
    border: none
    font: inherit
    letter-spacing: normal
    tab-size: 2
    white-space: pre

  pre
    min-width: 100%
    width: max-content
    pointer-events: none

  textarea
    position: absolute
    inset: 0
    width: 100%
    height: 100%
    overflow: hidden
    outline: none
    resize: none
    background: none
    color: transparent
    caret-color: var(--color-text-white)

    &::placeholder
      color: var(--dc-text-faint)

    &::selection
      background-color: #6C80F666

  .count
    padding: 6px 12px
    border-top: 2px solid var(--color-grey-lighter)
    text-align: right
    font-size: .85rem
    color: var(--dc-text-faint)
    user-select: none

  :deep(.comment)
    color: #7C7C83

  :deep(.string)
    color: #9ECE8A

  :deep(.regex)
    color: #E8A87C

  :deep(.number), :deep(.value)
    color: #F0B26B

  :deep(.keyword)
    color: #C79BF2

  :deep(.function)
    color: #8BA9FB
</style>
