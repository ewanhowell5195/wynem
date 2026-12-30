<script setup>
  import { ref } from "vue"
  import Icon from "../components/Icon.js"
  import { insertText } from "../lib/insert.js"
  import Field from "./Field.vue"
  import PlaceholderMenu from "./PlaceholderMenu.vue"

  defineOptions({ inheritAttrs: false })
  defineProps({ label: String, help: String, error: String, invalid: Boolean, icon: String, clearable: Boolean, inserts: Array, disabled: Boolean })

  const value = defineModel({ type: String })

  const input = ref()

  function clear() {
    value.value = ""
    input.value.focus()
  }
</script>

<template>
  <Field :label="label" :help="help" :error="error">
    <template #default="{ id }">
      <span class="control" :class="{ invalid: invalid || error, disabled }">
        <Icon v-if="icon" :name="icon" />
        <slot name="before"></slot>
        <input :id="id" ref="input" v-model="value" spellcheck="false" autocomplete="off" v-bind="$attrs" :disabled="disabled" :aria-invalid="!!(invalid || error) || undefined">
        <button v-if="clearable && value" type="button" class="clear" title="Clear" aria-label="Clear" @click="clear"><Icon name="close" /></button>
        <PlaceholderMenu v-if="inserts" class="inserts" wide :items="inserts" @insert="insertText(input, $event)" />
      </span>
    </template>
    <template v-if="$slots.help" #help><slot name="help"></slot></template>
  </Field>
</template>

<style lang="stylus" scoped>
  @import "./control.styl"

  .control
    position: relative
    cursor: text

  input
    flex: 1
    min-width: 0
    height: calc(var(--ui-control) - 2px)
    padding: 0
    border: none
    outline: none
    background: none
    color: inherit
    font: inherit

    &::placeholder
      color: var(--ui-text-faint)

  .clear
    display: flex
    flex: none
    margin-right: -6px
    padding: 4px
    border: none
    border-radius: var(--ui-radius-small)
    background: none
    color: var(--ui-text-muted)
    cursor: pointer
    user-select: none

    &:hover
      background-color: var(--ui-button-hover)
      color: var(--ui-text)

    &:focus-visible
      outline: none
      box-shadow: 0 0 0 2px var(--ui-blue-ring)

    svg
      fill: currentColor

  .inserts
    margin-right: -6px
</style>
