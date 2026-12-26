<script setup>
  import IconButton from "../ui/IconButton.vue"
  import ServerIcon from "./ServerIcon.vue"

  defineProps({ title: String, back: String, backName: String, server: Object })
</script>

<template>
  <div class="heading">
    <div class="title">
      <IconButton class="back" icon="arrow_left" :label="`Back to ${backName}`" :to="back" />
      <ServerIcon v-if="server" :server="server" />
      <h1>{{ title }}</h1>
    </div>
    <div v-if="$slots.default" class="about"><slot /></div>
    <div v-if="$slots.actions" class="actions"><slot name="actions" /></div>
  </div>
</template>

<style lang="stylus" scoped>
  .heading
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: 8px 16px
    margin-bottom: 28px

  .title
    flex: 1
    min-width: 0
    display: flex
    align-items: center
    gap: 14px

  .back
    padding: 8px
    background-color: var(--color-grey-light)

  .about
    order: 1
    width: 100%

  h1
    margin: 0
    min-height: 1.2em
    font-size: 2rem
    text-shadow: -3px 3px 1px var(--color-text-shadow)
    overflow-wrap: anywhere

  .actions
    display: flex
    flex-wrap: wrap
    gap: 12px

    > :deep(.button)
      min-width: 0

  @media only screen and (max-width: 600px)
    h1
      font-size: 1.6rem

    .title
      flex-basis: 100%

    .actions
      order: 2
      width: 100%
      margin-top: 4px

      > :deep(*)
        flex: 1
</style>
