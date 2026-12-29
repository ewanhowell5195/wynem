<script setup>
  import { computed } from "vue"
  import { parseString } from "../../lib/markdown.js"
  import { parseMessage } from "../../lib/messages.js"

  const props = defineProps({
    text: String,
    untrusted: Boolean,
    placeholders: Array,
    roles: Object,
    tag: { type: String, default: "div" }
  })

  const html = computed(() => props.untrusted ? parseMessage(props.text, props.placeholders, props.roles) : parseString(props.text))
</script>

<template>
  <component :is="tag" v-html="html"></component>
</template>

<style lang="stylus" scoped>
  :deep(code)
    font-family: var(--font-code)

  :deep(.inline-code)
    padding: 1px 3px
    margin: -2px 0
    font-family: var(--font-code)
    font-size: .85em
    border-radius: 4px
    border: 1px solid var(--dc-border-strong)
    background-color: var(--dc-code-bg)

  :deep(.codeblock)
    font-family: var(--font-code)
    font-size: 14px
    line-height: 18px
    background-color: var(--dc-code-bg)
    border: 1px solid var(--dc-border-strong)
    color: var(--color-text-white)
    padding: 7px
    border-radius: 4px
    margin-top: 6px
    white-space: pre-wrap

    code
      background: none
      border: none
      padding: 0
      margin: 0
      font-size: inherit

  :deep(.ping)
    background-color: var(--dc-mention-bg)
    border-radius: 3px
    padding: 0 2px
    font-weight: 500
    color: var(--dc-mention-text) !important
    cursor: pointer
    transition: background-color .05s ease-out, color .05s ease-out
    user-select: none
    text-decoration: none

    &:hover
      background-color: var(--dc-blurple)
      color: var(--color-text-white) !important

  :deep(.role)
    color: #ff993c !important
    background-color: #4e3b2a

    &:hover
      color: #ff993c !important
      background-color: #63452C

  :deep(.emoji)
    width: 1.375em
    height: 1.375em
    margin-bottom: -0.3em

  :deep(.timestamp)
    padding: 0 2px
    border-radius: 3px
    background-color: var(--dc-secondary-hover)

  :deep(.spoiler)
    padding: 0 2px
    border-radius: 4px
    background-color: var(--dc-secondary-hover)

  :deep(.listbar)
    background-color: var(--dc-quote-bar)
    width: 4px
    border-radius: 4px
    display: inline-block
    margin: 0 12px -3px 0
    height: 1.15em

  :deep(.heading1)
    font-size: 24px
    font-weight: 600
    line-height: 33px
    margin: 16px 0 8px
    display: block
    color: var(--color-text-white)

    &:first-child:not(.spaced)
      margin-top: 0

  :deep(.heading2)
    font-size: 20px
    font-weight: 600
    line-height: 27.5px
    margin: 16px 0 8px
    display: block
    color: var(--color-text-white)

    &:first-child:not(.spaced)
      margin-top: 0

  :deep(.heading3)
    font-size: 16px
    font-weight: 600
    line-height: 22px
    margin: 16px 0 8px
    display: block
    color: var(--color-text-white)

    &:first-child:not(.spaced)
      margin-top: 0

  :deep(.small)
    display: block
    font-size: .85em
    color: var(--dc-text-soft)

  :deep(a.anchor)
    color: var(--dc-link)
    text-decoration: none

    &:hover
      text-decoration: underline
</style>
