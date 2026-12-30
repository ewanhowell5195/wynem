<script setup>
  import Field from "./Field.vue"

  defineOptions({ inheritAttrs: false })
  defineProps({ label: String, help: String, error: String, disabled: Boolean })

  const value = defineModel({ type: String })
</script>

<template>
  <Field :label="label" :help="help" :error="error" v-slot="{ id }">
    <textarea :id="id" v-model="value" v-bind="$attrs" class="control" :class="{ invalid: error, disabled }" :disabled="disabled" :aria-invalid="!!error || undefined"></textarea>
  </Field>
</template>

<style lang="stylus" scoped>
  @import "./control.styl"

  textarea.control
    display: block
    min-height: 96px
    padding: var(--ui-space-3) var(--ui-space-3)
    resize: vertical

    &::placeholder
      color: var(--ui-text-faint)
</style>
