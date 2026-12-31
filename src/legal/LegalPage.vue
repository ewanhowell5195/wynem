<script setup>
  import ArticlePage from "../frame/ArticlePage.vue"

  defineProps({ title: String, updated: String })

  const pages = [
    { name: "Terms of Service", icon: "document", to: "/terms" },
    { name: "Privacy Policy", icon: "shield", to: "/privacy" }
  ]
</script>

<template>
  <ArticlePage :title="title" :pages="pages">
    <template #note><p>Last updated: {{ updated }}</p></template>
    <slot></slot>
  </ArticlePage>
</template>
