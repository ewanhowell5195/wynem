<script setup>
  import Badge from "../kit/Badge.vue"
  import LinkRow from "../kit/LinkRow.vue"
  import Panel from "../kit/Panel.vue"
  import { countItems } from "../lib/settings.js"
  import { pathTo } from "./paths.js"

  defineProps({ pages: Array, target: String })
</script>

<template>
  <Panel class="page-links">
    <LinkRow v-for="page in pages" :key="page.id" :to="pathTo(target, page.id)" :icon="page.icon ?? 'slash'" :title="page.name" :description="page.description">
      <template v-if="countItems(page) != null" #end><Badge>{{ countItems(page) }}</Badge></template>
    </LinkRow>
  </Panel>
</template>

<style lang="stylus" scoped>
  .page-links
    margin-bottom: var(--ui-space-8)
</style>
