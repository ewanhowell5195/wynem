<script setup>
  import { computed } from "vue"
  import ExportData from "./ExportData.vue"
  import PageHeading from "./PageHeading.vue"
  import PageTiles from "./PageTiles.vue"
  import BotText from "../settings/BotText.vue"
  import SettingCards from "../settings/SettingCards.vue"
  import { findOnlySystem, makeCards } from "../../lib/cards.js"

  const props = defineProps({ target: Object, category: Object })

  const only = computed(() => findOnlySystem(props.category))
  const cards = computed(() => makeCards(props.category))
</script>

<template>
  <div class="category-page">
    <PageHeading :title="category.name" back="/dashboard" back-name="all servers">
      <BotText v-if="only" class="about" :text="only.description" />
    </PageHeading>
    <PageTiles v-if="category.pages.length" :pages="category.pages" :path="`/dashboard/${target.id}`" />
    <SettingCards v-if="cards.length" :target="target.id" :cards="cards" :halves="!only" />
    <ExportData v-if="category.canExport" :target="target.id" />
  </div>
</template>

<style lang="stylus" scoped>
  .category-page
    display: contents

  .about
    margin-top: 4px
    color: var(--dc-text-muted)
</style>
