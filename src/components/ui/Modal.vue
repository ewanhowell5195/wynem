<script setup>
  import { ref, onMounted } from "vue"
  import Icon from "../Icon.js"

  defineProps({ title: String, dismissable: Boolean })
  const emit = defineEmits(["close"])

  const dialog = ref()

  onMounted(() => dialog.value.showModal())
</script>

<template>
  <Teleport to="body">
    <dialog ref="dialog" :aria-label="title" @cancel.prevent="emit('close')" @click.self="dismissable && emit('close')">
      <div class="panel">
        <div class="top">
          <h2>{{ title }}</h2>
          <button type="button" title="Close" @click="emit('close')"><Icon name="close" /></button>
        </div>
        <slot />
      </div>
    </dialog>
  </Teleport>
</template>

<style lang="stylus" scoped>
  dialog
    width: 100%
    height: 100%
    max-width: none
    max-height: none
    padding: 20px
    box-sizing: border-box
    border: none
    background: none
    color: inherit
    overflow: hidden auto
    overscroll-behavior: contain

    &[open]
      display: flex

    &::backdrop
      background-color: rgba(0, 0, 0, .7)

  .panel
    width: 100%
    max-width: 520px
    margin: auto
    padding: 20px
    box-sizing: border-box
    border: 2px solid var(--color-grey-lighter)
    border-radius: 10px
    background-color: var(--color-grey-light)
    --color-inset: var(--color-grey)
    box-shadow: 0 10px 30px var(--color-shadow)

  .top
    display: flex
    align-items: center
    gap: 12px
    margin-bottom: 20px

  h2
    flex: 1
    min-width: 0
    margin: 0
    font-size: 1.5rem
    overflow-wrap: anywhere

  button
    display: flex
    padding: 6px
    border: none
    border-radius: 6px
    background: none
    cursor: pointer
    user-select: none

    &:hover
      background-color: var(--color-grey-lighter)

  svg
    width: 20px
    height: 20px
    fill: var(--dc-text-soft)
</style>
