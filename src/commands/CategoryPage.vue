<script setup>
  import { computed } from "vue"
  import { findCategory } from "../lib/commands.js"
  import CategoryCards from "./CategoryCards.vue"
  import CommandHeading from "./CommandHeading.vue"
  import CommandList from "./CommandList.vue"
  import CommandText from "./CommandText.vue"
  import MoreInfo from "./MoreInfo.vue"
  import { categoryName } from "./names.js"

  const props = defineProps({ path: Array })

  const category = computed(() => findCategory(props.path))
</script>

<template>
  <div>
    <CommandHeading :title="categoryName(path.at(-1))" :parents="path.slice(0, -1)">
      <CommandText v-for="text in [category.description ?? []].flat()" :key="text" :text="text" />
    </CommandHeading>
    <div class="parts">
      <MoreInfo v-if="category.extra" :sections="category.extra" />
      <CategoryCards v-if="category.categories" :categories="category.categories" :parents="path" />
      <CommandList v-if="category.commands.length" :items="category.commands.map(id => ({ id }))" />
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .parts
    display: flex
    flex-direction: column
    gap: var(--ui-space-6)
</style>
