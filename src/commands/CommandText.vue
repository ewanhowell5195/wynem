<script setup>
  import { computed } from "vue"
  import { router } from "../router.js"
  import { formatText } from "./text.js"

  const props = defineProps({ text: String })

  const html = computed(() => formatText(props.text))

  function onClick(e) {
    const path = e.target.closest("a")?.getAttribute("href")
    if (!path?.startsWith("/") || e.ctrlKey || e.metaKey || e.shiftKey) return
    e.preventDefault()
    router.push(path)
  }
</script>

<template>
  <div class="command-text" v-html="html" @click="onClick"></div>
</template>

<style lang="stylus" scoped>
  .command-text
    overflow-wrap: anywhere

    :deep(p), :deep(ul), :deep(pre)
      margin: 0

      & + *
        margin-top: var(--ui-space-2)

    :deep(p:has(.ui-code))
      line-height: 1.75

    :deep(ul)
      padding-left: var(--ui-space-5)

    :deep(li)
      margin-top: 2px

      &::marker
        color: var(--ui-text-faint)

    :deep(a)
      color: var(--ui-blue-text)

      .ui-code
        text-decoration: inherit

    :deep(strong)
      color: var(--ui-text)
      font-weight: 600

    :deep(pre)
      padding: var(--ui-space-3)
      border-radius: var(--ui-radius)
      background-color: var(--ui-field)
      color: var(--ui-text-soft)
      font: var(--ui-type-code)
      line-height: 1.6
      white-space: pre-wrap

    :deep(.long)
      column-width: 190px
      column-gap: var(--ui-space-5)
</style>
