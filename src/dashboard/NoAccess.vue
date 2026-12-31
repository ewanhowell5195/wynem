<script setup>
  import Icon from "../components/Icon.js"

  defineProps({ title: String })
</script>

<template>
  <div class="no-access">
    <Icon name="lock" />
    <h1 class="ui-title">{{ title }}</h1>
    <p><slot></slot></p>
    <div v-if="$slots.actions" class="actions"><slot name="actions"></slot></div>
  </div>
</template>

<style lang="stylus" scoped>
  .no-access
    display: flex
    flex-direction: column
    align-items: center
    padding: var(--ui-space-9) var(--ui-space-4)
    text-align: center
    text-wrap: balance

    > svg
      width: 40px
      height: 40px
      margin-bottom: var(--ui-space-5)
      fill: var(--ui-text-faint)

  h1, p
    margin: 0
    overflow-wrap: anywhere

  p
    max-width: 480px
    margin-top: var(--ui-space-2)
    color: var(--ui-text-muted)

  .actions
    display: flex
    flex-wrap: wrap
    justify-content: center
    gap: var(--ui-space-3)
    margin-top: var(--ui-space-6)
</style>
