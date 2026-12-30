<script setup>
  import { ref, computed } from "vue"
  import { highlight } from "../lib/highlight.js"
  import Field from "./Field.vue"

  defineOptions({ inheritAttrs: false })
  defineProps({ label: String, help: String, error: String, invalid: Boolean, maxlength: Number, disabled: Boolean })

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
  <Field :label="label" :help="help" :error="error" v-slot="{ id }">
    <div class="control" :class="{ invalid: invalid || error, disabled }">
      <div class="scroll">
        <div class="numbers" aria-hidden="true"><div v-for="line in lines" :key="line">{{ line }}</div></div>
        <div class="editor">
          <pre aria-hidden="true" v-html="html"></pre>
          <textarea :id="id" ref="area" v-model="code" v-bind="$attrs" :maxlength="maxlength" :disabled="disabled" wrap="off" spellcheck="false" autocomplete="off" autocapitalize="off" @keydown="onKey"></textarea>
        </div>
      </div>
      <div v-if="maxlength" class="count">{{ code.length }} / {{ maxlength }}</div>
    </div>
  </Field>
</template>

<style lang="stylus" scoped>
  @import "./control.styl"

  .control
    display: block
    padding: 0
    overflow: hidden

  .scroll
    display: flex
    min-height: 200px
    max-height: 560px
    overflow: auto
    font: 13px/20px var(--ui-font-code)

  .numbers
    position: sticky
    left: 0
    z-index: 1
    flex: none
    height: max-content
    min-width: 32px
    min-height: 200px
    padding: var(--ui-space-3) var(--ui-space-2)
    border-right: 1px solid var(--ui-line-strong)
    background-color: var(--ui-field)
    color: var(--ui-text-faint)
    text-align: right
    user-select: none

  .editor
    position: relative
    flex: 1 0 auto
    height: max-content
    min-height: 200px

  pre, textarea
    margin: 0
    padding: var(--ui-space-3)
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
    caret-color: var(--ui-text)

    &::placeholder
      color: var(--ui-text-faint)

    &::selection
      background-color: var(--ui-blue-ring)

  .count
    padding: 6px var(--ui-space-3)
    border-top: 1px solid var(--ui-line-strong)
    color: var(--ui-text-faint)
    font: var(--ui-type-small)
    text-align: right
    user-select: none

  :deep(.comment)
    color: var(--ui-text-muted)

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
