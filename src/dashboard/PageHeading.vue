<script setup>
  import Icon from "../components/Icon.js"
  import Link from "../components/Link.vue"

  defineProps({ title: String, back: String, backName: String })
</script>

<template>
  <header class="page-heading">
    <Link v-if="back" class="back" :to="back"><Icon name="arrow_left" />{{ backName }}</Link>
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

  .back
    display: inline-flex
    align-items: center
    gap: 6px
    margin-bottom: var(--ui-space-2)
    border-radius: var(--ui-radius-small)
    color: var(--ui-text-muted)
    font: var(--ui-type-small)
    font-weight: 500
    text-decoration: none
    user-select: none
    transition: color var(--ui-speed)

    &:hover
      color: var(--ui-text)

    &:focus-visible
      outline: none
      box-shadow: 0 0 0 3px var(--ui-blue-ring)

    svg
      width: 16px
      height: 16px
      fill: currentColor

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

  @container dashboard (max-width: 600px)
    .row
      flex-direction: column
      align-items: stretch

    .actions
      > :deep(.button)
        flex: 1
</style>
