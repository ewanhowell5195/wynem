<script setup>
  import { ref } from "vue"
  import Icon from "../Icon.js"

  defineOptions({ inheritAttrs: false })
  defineProps({ clearable: Boolean, invalid: Boolean })

  const text = defineModel({ type: String })
  const input = ref()

  function clear() {
    text.value = ""
    input.value.focus()
  }
</script>

<template>
  <div class="input" :class="{ invalid }">
    <slot />
    <input v-model="text" ref="input" v-bind="$attrs" spellcheck="false" autocomplete="off">
    <button v-if="clearable && text" type="button" title="Clear" @click="clear"><Icon name="close" /></button>
  </div>
</template>

<style lang="stylus" scoped>
  @import "../../styles/input.styl"

  button
    display: flex
    padding: 4px
    margin-right: -6px
    border: none
    border-radius: 4px
    background: none
    cursor: pointer
    user-select: none

    &:hover
      background-color: var(--color-grey-lighter)

  svg
    width: 18px
    height: 18px
    fill: var(--dc-text-soft)
</style>
