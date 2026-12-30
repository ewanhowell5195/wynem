<script setup>
  import Icon from "../components/Icon.js"
  import Field from "./Field.vue"

  defineOptions({ inheritAttrs: false })
  defineProps({ label: String, help: String, error: String, icon: String, disabled: Boolean })

  const value = defineModel({ type: String })
</script>

<template>
  <Field :label="label" :help="help" :error="error">
    <template #default="{ id }">
      <span class="control" :class="{ invalid: error, disabled }">
        <Icon v-if="icon" :name="icon" />
        <input :id="id" v-model="value" v-bind="$attrs" :disabled="disabled" :aria-invalid="!!error || undefined">
      </span>
    </template>
    <template v-if="$slots.help" #help><slot name="help"></slot></template>
  </Field>
</template>

<style lang="stylus" scoped>
  @import "./control.styl"

  .control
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
</style>
