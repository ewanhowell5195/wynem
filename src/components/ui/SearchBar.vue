<script setup>
  import { ref } from "vue"
  import Icon from "../Icon.js"

  defineProps({ placeholder: { type: String, default: "Search..." }, compact: Boolean })

  const text = defineModel()
  const input = ref()
</script>

<template>
  <div class="search" :class="{ compact }" @click="input.focus()">
    <Icon name="search" />
    <input v-model="text" ref="input" :placeholder="placeholder">
    <slot></slot>
  </div>
</template>

<style lang="stylus" scoped>
  .search
    display: flex
    align-items: center
    background-color: var(--color-grey-light)
    border-radius: 10px
    margin-top: 20px
    padding: 4px 10px
    box-shadow: var(--box-shadow)
    cursor: text

    > svg
      width: 32px
      height: 32px
      padding: 0 4px
      fill: var(--color-text-white)
      flex-shrink: 0

    > input
      border: none
      outline: none
      background-color: transparent
      height: 40px
      width: 100%
      font-size: 1.2rem
      padding: 0

      &::placeholder
        color: var(--dc-text-faint)

  .compact
    width: 168px
    height: var(--header-height)
    position: relative
    margin-top: 0
    padding: 0 10px 0 0
    border-radius: 0
    box-shadow: none

    > input
      position: absolute
      left: 40px
      width: 128px
      z-index: 1
</style>
