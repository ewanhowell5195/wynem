<script setup>
  import BackLink from "../components/BackLink.vue"

  defineProps({ title: String, back: String, backName: String })
</script>

<template>
  <header class="page-heading">
    <BackLink v-if="back" :to="back">{{ backName }}</BackLink>
    <div class="row">
      <div class="text">
        <h1 class="ui-title">{{ title }}</h1>
        <slot></slot>
      </div>
      <div v-if="$slots.actions" class="actions"><slot name="actions"></slot></div>
    </div>
  </header>
</template>

<style lang="stylus" scoped>
  .page-heading
    margin-bottom: var(--ui-space-6)

  .back-link
    margin-bottom: var(--ui-space-2)

  .row
    display: flex
    align-items: flex-start
    justify-content: space-between
    gap: var(--ui-space-4) var(--ui-space-5)

  .text
    flex: 1
    min-width: 0

  h1
    min-height: 1.2em
    margin: 0
    overflow-wrap: anywhere

  .actions
    display: flex
    flex-wrap: wrap
    gap: var(--ui-space-2)

  .page-heading :deep(.bot-text)
    max-width: 640px
    margin-top: var(--ui-space-1)
    font: var(--ui-type-body)

  @container page (max-width: 600px)
    .row
      flex-direction: column
      align-items: stretch

    .actions
      > :deep(.button)
        flex: 1
</style>
