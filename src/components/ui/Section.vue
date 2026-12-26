<script setup>
  defineProps({ title: String })
</script>

<template>
  <section class="section">
    <h2 v-if="title"><slot name="icon" /><span>{{ title }}</span></h2>
    <slot />
  </section>
</template>

<style lang="stylus" scoped>
  .section
    min-width: 0
    border-radius: 10px
    background-color: var(--color-grey-light)
    box-shadow: var(--box-shadow)

  h2
    display: flex
    align-items: center
    gap: 12px
    margin: 0
    padding: 14px 20px
    border-bottom: 1px solid var(--color-grey-lighter)
    font-size: 1.15rem
    text-shadow: var(--text-shadow)

    span
      min-width: 0
      overflow-wrap: anywhere
</style>
