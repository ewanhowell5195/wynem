<script setup>
  import DiscordMock from "../discord/DiscordMock.vue"
  import Columns from "../features/blocks/Columns.vue"
  import Compare from "../features/blocks/Compare.vue"
  import Pictures from "../features/blocks/Pictures.vue"
  import Steps from "../features/blocks/Steps.vue"
  import TabbedExamples from "../features/blocks/TabbedExamples.vue"
  import CodeBlock from "../kit/CodeBlock.vue"
  import { followLink } from "../lib/follow.js"

  defineProps({ blocks: Array })

  const parts = { columns: Columns, compare: Compare, pictures: Pictures, steps: Steps, tabs: TabbedExamples }

  function gridColumns({ layout, items }) {
    if (layout !== "grid") return
    const columns = [5, 4, 3].find(columns => items.length % columns === 0) ?? Math.min(items.length, 4)
    return { "--columns": columns, "--columns-medium": columns === 3 ? 3 : 2, "--columns-small": items.length < 8 ? 1 : 2 }
  }
</script>

<template>
  <div class="content-blocks" @click="followLink">
    <template v-for="(block, i) in blocks" :key="i">
      <p v-if="block.type === 'text'" v-html="block.html"></p>
      <h3 v-else-if="block.type === 'heading'" class="ui-heading" v-html="block.html"></h3>
      <CodeBlock v-else-if="block.type === 'code'" :code="block.code" />
      <dl v-else-if="block.type === 'list'" :class="block.layout" :style="gridColumns(block)">
        <div v-for="[term, text] in block.items" :key="term" :class="{ 'ui-level-2': block.layout === 'grid' }">
          <dt v-html="term"></dt>
          <dd v-html="text"></dd>
        </div>
      </dl>
      <component :is="parts[block.type]" v-else-if="parts[block.type]" :block="block" />
      <DiscordMock v-else :block="block" />
    </template>
  </div>
</template>

<style lang="stylus" scoped>
  @import "../kit/links.styl"

  .code-block, .dc, dl, .columns, .compare, .pictures, .steps, .tabbed
    margin: var(--ui-space-5) 0 0

  dl
    border-top: 1px solid var(--ui-line)

    > div
      display: grid
      grid-template-columns: 200px minmax(0, 1fr)
      gap: var(--ui-space-1) var(--ui-space-5)
      padding: var(--ui-space-3) 0
      border-bottom: 1px solid var(--ui-line)
      font: var(--ui-type-body)

    &.narrow > div
      grid-template-columns: 80px minmax(0, 1fr)

    &.stacked > div
      grid-template-columns: minmax(0, 1fr)

    &.grid
      display: grid
      grid-template-columns: repeat(var(--columns), minmax(0, 1fr))
      gap: var(--ui-space-3)
      border-top: none

      > div
        display: block
        padding: var(--ui-space-4)
        border-bottom: none
        border-radius: var(--ui-radius-panel)
        background-color: var(--ui-surface)

      dd
        margin-top: var(--ui-space-3)
        color: var(--ui-text-soft)

  p, dl
    :deep(a)
      text-link()

  dt
    color: var(--ui-text)
    font-weight: 600

  dd
    margin: 0

  @media (max-width: 1100px)
    dl.grid
      grid-template-columns: repeat(var(--columns-medium), minmax(0, 1fr))

  @media (max-width: 767px)
    dl.grid
      grid-template-columns: repeat(var(--columns-small), minmax(0, 1fr))

    dl:not(.narrow) > div
      grid-template-columns: minmax(0, 1fr)
</style>
