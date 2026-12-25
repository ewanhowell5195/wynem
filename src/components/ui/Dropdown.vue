<script setup>
  import { ref, watch } from "vue"
  import Icon from "../Icon.js"

  const props = defineProps({ title: String, note: String, expanded: Boolean })

  const open = ref(props.expanded)

  watch(() => props.expanded, expanded => open.value = expanded)
</script>

<template>
  <section class="dropdown">
    <h2>
      <button type="button" :aria-expanded="open" @click="open = !open">
        <slot name="icon" />
        <span class="title">{{ title }}</span>
        <span class="note">{{ note }}</span>
        <Icon name="drop" />
      </button>
    </h2>
    <div v-if="open" class="contents"><slot /></div>
  </section>
</template>

<style lang="stylus" scoped>
  .dropdown
    min-width: 0
    overflow: hidden
    border-radius: 10px
    background-color: var(--color-grey-light)
    box-shadow: var(--box-shadow)

  h2
    margin: 0
    font-size: 1.15rem

  button
    display: flex
    align-items: center
    gap: 12px
    width: 100%
    padding: 14px 20px
    border: none
    background: none
    color: var(--color-text-white)
    font: inherit
    text-align: left
    cursor: pointer
    user-select: none
    transition: background-color .15s

    &:hover
      background-color: var(--color-grey-lighter)

    &:focus-visible
      outline: 2px solid var(--color-blue)
      outline-offset: -2px

    > svg
      width: 20px
      height: 20px
      flex-shrink: 0
      fill: var(--color-text-white)
      transition: transform .15s

    &[aria-expanded=true] > svg
      transform: rotate(180deg)

  .title
    flex: 1
    min-width: 0
    overflow-wrap: anywhere
    text-shadow: var(--text-shadow)

  .note
    flex-shrink: 0
    font-size: 1rem
    font-weight: 400
    color: var(--dc-text-muted)

  .contents
    border-top: 1px solid var(--color-grey-lighter)
</style>
