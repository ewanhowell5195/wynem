<script setup>
  import SettingField from "../settings/SettingField.vue"
  import { errorsWithin } from "../../lib/fields.js"

  defineProps({ fields: Array, values: Object, errors: Object, hideLabel: String })
  const emit = defineEmits(["change"])
</script>

<template>
  <div class="fields">
    <SettingField
      v-for="field of fields"
      :key="field.id"
      stacked
      :field="field"
      :name="field.label"
      :hide-name="field.label === hideLabel"
      :description="field.description"
      :error="errors?.[field.id] && { description: errors[field.id] }"
      :errors="errorsWithin(errors, `${field.id}.`)"
      :model-value="values[field.id]"
      @update:model-value="emit('change', field.id, $event)"
    />
  </div>
</template>

<style lang="stylus" scoped>
  .fields
    display: flex
    flex-direction: column
    gap: 20px
</style>
