<script setup>
  defineProps({ option: Object })
</script>

<template>
  <a v-if="option.link" class="argument-type" :href="option.link" target="_blank" rel="noopener">{{ option.type }}</a>
  <span v-else class="argument-type">{{ option.type }}</span>
</template>

<style lang="stylus" scoped>
  .argument-type
    color: var(--ui-text-muted)
    font: var(--ui-type-small)

  a
    text-decoration-color: var(--ui-text-faint)
    text-underline-offset: 3px

    &:hover
      color: var(--ui-text)
</style>
