<script setup>
  defineProps({ title: String })
</script>

<template>
  <section class="page-section">
    <h2 class="ui-heading">{{ title }}</h2>
    <slot></slot>
  </section>
</template>

<style lang="stylus" scoped>
  .page-section
    min-width: 0

  h2
    margin: 0 0 var(--ui-space-3)
</style>
