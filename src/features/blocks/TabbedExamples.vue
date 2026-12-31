<script setup>
  import { ref } from "vue"
  import ContentBlocks from "../../components/ContentBlocks.vue"
  import ChoiceBar from "../../kit/ChoiceBar.vue"

  const props = defineProps({ block: Object, label: String })

  const names = props.block.items.map(item => item.name)
  const active = ref(names[0])
</script>

<template>
  <div class="tabbed">
    <ChoiceBar v-model="active" :options="names" :label="label" />
    <div class="panels">
      <div v-for="item in block.items" :key="item.name" class="panel" :class="{ active: item.name === active }" :inert="item.name !== active">
        <ContentBlocks class="text" :blocks="item.text" />
        <ContentBlocks class="example" :blocks="item.content" />
      </div>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .panels
    display: grid
    margin-top: var(--ui-space-7)

  .panel
    grid-area: 1 / 1
    display: grid
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr)
    align-items: start
    gap: var(--ui-space-6) var(--ui-space-10)
    visibility: hidden
    opacity: 0
    transition: opacity .2s

    &.active
      visibility: visible
      opacity: 1

  .text
    max-width: 560px

    :deep(p)
      margin: 0
      color: var(--ui-text-soft)
      font: var(--ui-type-large)
      text-wrap: pretty

      + p
        margin-top: var(--ui-space-3)

    :deep(.steps)
      max-width: 400px

  .example
    container-type: inline-size

    > :deep(:first-child)
      margin-top: 0

  @media (max-width: 900px)
    .panel
      grid-template-columns: minmax(0, 1fr)
      align-content: start
</style>
