<script setup>
  import { ref } from "vue"
  import Icon from "../Icon.js"
  import PlaceholderMenu from "./PlaceholderMenu.vue"
  import { insertText } from "../../lib/insert.js"

  defineOptions({ inheritAttrs: false })
  defineProps({ clearable: Boolean, invalid: Boolean, inserts: Array, maxlength: Number })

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
    <input v-model="text" ref="input" v-bind="$attrs" :maxlength="maxlength" spellcheck="false" autocomplete="off">
    <button v-if="clearable && text" type="button" class="clear" title="Clear" @click="clear"><Icon name="close" /></button>
    <PlaceholderMenu v-if="inserts" class="inserts" :items="inserts" @insert="insertText(input, $event)" />
  </div>
</template>

<style lang="stylus" scoped>
  @import "../../styles/input.styl"

  .clear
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

  .inserts
    margin-right: -4px
</style>
