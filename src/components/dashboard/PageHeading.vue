<script setup>
  import IconButton from "../ui/IconButton.vue"
  import ServerIcon from "./ServerIcon.vue"

  defineProps({ title: String, back: String, backName: String, server: Object })
</script>

<template>
  <div class="heading">
    <IconButton class="back" icon="arrow_left" :label="`Back to ${backName}`" :to="back" />
    <ServerIcon v-if="server" :server="server" />
    <div class="about">
      <h1>{{ title }}</h1>
      <slot />
    </div>
    <div v-if="$slots.actions" class="actions"><slot name="actions" /></div>
  </div>
</template>

<style lang="stylus" scoped>
  .heading
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: 12px 16px
    margin-bottom: 24px

  .back
    padding: 11px
    background-color: var(--color-grey-light)
    box-shadow: var(--box-shadow)

  .about
    flex: 1
    min-width: 0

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

    .actions
      width: 100%

      > :deep(*)
        flex: 1
</style>
