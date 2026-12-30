<script setup>
  defineProps({ label: String, title: String, text: String, centred: Boolean })
</script>

<template>
  <header class="section-head" :class="{ centred }">
    <span v-if="label" class="label">{{ label }}</span>
    <h2 class="ui-title">{{ title }}</h2>
    <p v-if="text" class="ui-large">{{ text }}</p>
  </header>
</template>

<style lang="stylus" scoped>
  .section-head
    max-width: 640px
    margin-bottom: var(--ui-space-7)

  .label
    display: block
    margin-bottom: var(--ui-space-2)
    color: var(--ui-blue-text)
    font: var(--ui-type-caption)
    letter-spacing: .04em
    text-transform: uppercase

  h2
    margin: 0

  p
    margin: var(--ui-space-3) 0 0
    color: var(--ui-text-soft)

  .centred
    margin-left: auto
    margin-right: auto
    text-align: center
</style>
