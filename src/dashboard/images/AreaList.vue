<script setup>
  import Button from "../../kit/Button.vue"
  import List from "../../kit/List.vue"
  import { isDistorted } from "../../lib/quads.js"
  import { sampleColours } from "../../lib/samples.js"

  defineProps({ problems: Array, max: Number })
  const emit = defineEmits(["add"])

  const areas = defineModel({ type: Array })
  const selected = defineModel("selected", { type: Number })

  const typeOf = area => isDistorted(area) ? "Distorted" : area.type === "rotated" ? "Rotated" : "Simple"
  const describe = area => [typeOf(area), area.shape === "round" && "round", area.location === "behind" ? "behind" : "in front"].filter(Boolean).join(", ")
</script>

<template>
  <List v-model="areas" v-model:selected="selected" grid selectable reorderable item="image" :names="areas.map((area, i) => `Image ${i + 1}`)" :invalid="problems.map(Boolean)">
    <template #default="{ entry, place }">
      <span class="number" :style="{ background: sampleColours[place] }">{{ place + 1 }}</span>
      <span class="text">
        <strong>Image {{ place + 1 }}</strong>
        <small>{{ describe(entry) }}</small>
      </span>
    </template>
    <template v-if="areas.length < max" #end><Button dashed icon="add" class="add" @click="emit('add')">Add image</Button></template>
  </List>
</template>

<style lang="stylus" scoped>
  .number
    flex: none
    display: flex
    align-items: center
    justify-content: center
    width: 36px
    height: 36px
    border-radius: var(--ui-radius-small)
    color: var(--ui-on-colour)
    font: var(--ui-type-strong)

  .text
    flex: 1
    min-width: 0

  strong, small
    display: block
    overflow: hidden
    text-overflow: ellipsis
    white-space: nowrap

  strong
    font: var(--ui-type-strong)

  small
    color: var(--ui-text-muted)
    font: var(--ui-type-small)

  .add.add
    height: auto
    min-height: 56px
</style>
