<script setup>
  import { ref } from "vue"
  import Icon from "../../components/Icon.js"

  const props = defineProps({ command: String, plain: Boolean })

  const copied = ref(false)
  let timer

  async function copy() {
    await navigator.clipboard.writeText(props.command)
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => copied.value = false, 1500)
  }
</script>

<template>
  <button type="button" class="copy-command" :class="{ copied, plain }" :aria-label="`Copy ${command}`" :title="copied ? 'Copied' : 'Copy'" @click="copy">
    <code>{{ command }}</code>
    <Icon :name="copied ? 'check-bold' : 'copy'" />
  </button>
</template>

<style lang="stylus" scoped>
  .copy-command
    display: inline-flex
    align-items: center
    gap: var(--ui-space-2)
    max-width: 100%
    padding: 3px var(--ui-space-2)
    border: 1px solid var(--ui-line)
    border-radius: var(--ui-radius)
    background-color: var(--ui-field)
    color: var(--ui-text)
    text-align: left
    vertical-align: middle
    cursor: pointer
    user-select: none
    transition: background-color var(--ui-speed), border-color var(--ui-speed)

    &:hover
      border-color: var(--ui-line-strong)
      background-color: var(--ui-field-hover)

    &:focus-visible
      outline: none
      border-color: var(--ui-blue)
      box-shadow: 0 0 0 3px var(--ui-blue-ring)

    code
      min-width: 0
      font: var(--ui-type-code)
      font-size: 13px
      overflow-wrap: anywhere

    svg
      flex: none
      width: 14px
      height: 14px
      fill: var(--ui-text-faint)
      transition: fill var(--ui-speed)

    &:hover svg
      fill: var(--ui-text-soft)

    &.copied svg
      fill: var(--ui-green)

    &.plain
      padding: 0
      border: none
      background: none

      &:hover code
        text-decoration: underline

      &:focus-visible
        box-shadow: none
        outline: 2px solid var(--ui-blue)
        outline-offset: 4px
</style>
