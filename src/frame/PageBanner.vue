<script setup>
  import LogoGrid from "../components/LogoGrid.vue"
</script>

<template>
  <header class="page-banner">
    <LogoGrid />
    <div class="frame-column"><slot></slot></div>
  </header>
</template>

<style lang="stylus" scoped>
  .page-banner
    position: relative
    overflow: hidden
    padding: var(--ui-space-9) 0
    background: linear-gradient(180deg, var(--ui-blue-tint), transparent)

  .frame-column
    position: relative
</style>
