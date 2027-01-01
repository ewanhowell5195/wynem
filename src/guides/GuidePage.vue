<script setup>
  import BackLink from "../components/BackLink.vue"
  import ContentBlocks from "../components/ContentBlocks.vue"
  import ArticlePage from "../frame/ArticlePage.vue"
  import { guides, pathToGuide } from "./guides.js"

  defineProps({ guide: Object, content: Object })

  const pages = guides.map(({ id, name, icon }) => ({ name, icon, to: pathToGuide(id) }))
</script>

<template>
  <ArticlePage :title="guide.name" :pages="pages" :sections="content.sections">
    <template #above><BackLink to="/guides">Guides</BackLink></template>
    <ContentBlocks :blocks="content.intro" />
    <section v-for="section in content.sections" :id="section.id" :key="section.id">
      <h2 class="ui-title">{{ section.name }}</h2>
      <ContentBlocks :blocks="section.content" />
    </section>
  </ArticlePage>
</template>

<style lang="stylus" scoped>
  .back-link
    margin-bottom: var(--ui-space-2)
</style>
