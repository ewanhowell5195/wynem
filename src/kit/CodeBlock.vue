<script setup>
  import { computed } from "vue"
  import { useCopy } from "../lib/copy.js"
  import { highlight } from "../lib/highlight.js"
  import IconButton from "./IconButton.vue"

  const props = defineProps({ code: String })

  const { copied, copy } = useCopy()

  const html = computed(() => highlight(props.code.trim()))
</script>

<template>
  <div class="code-block">
    <pre tabindex="0" v-html="html"></pre>
    <IconButton small :icon="copied ? 'check-bold' : 'copy'" :label="copied ? 'Copied' : 'Copy'" @click="copy(code.trim())" />
  </div>
</template>

<style lang="stylus" scoped>
  @import "./code.styl"

  .code-block
    display: flex
    align-items: flex-start
    border: 1px solid var(--ui-line-strong)
    border-radius: var(--ui-radius)
    background-color: var(--ui-field)

  pre
    flex: 1
    min-width: 0
    margin: 0
    padding: var(--ui-space-3) var(--ui-space-4)
    overflow-x: auto
    outline: none
    color: var(--ui-text)
    font: 13px/20px var(--ui-font-code)
    tab-size: 2

    &:focus-visible
      border-radius: var(--ui-radius)
      box-shadow: 0 0 0 3px var(--ui-blue-ring)

  .icon-button
    margin: var(--ui-space-1)
</style>
