<script setup>
  import ArticlePage from "../frame/ArticlePage.vue"

  defineProps({ title: String, updated: String, sections: Array })

  const pages = [
    { name: "Terms of Service", icon: "document", to: "/terms" },
    { name: "Privacy Policy", icon: "shield", to: "/privacy" }
  ]
</script>

<template>
  <ArticlePage :title="title" :pages="pages" :sections="sections">
    <template #note><p>Last updated: {{ updated }}</p></template>
    <slot></slot>
    <section v-for="{ id, name, title } in sections" :id="id" :key="id">
      <h2 class="ui-title">{{ title ?? name }}</h2>
      <slot :name="id"></slot>
    </section>
  </ArticlePage>
</template>
