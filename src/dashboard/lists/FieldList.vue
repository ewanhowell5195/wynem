<script setup>
  import { errorsWithin } from "../../lib/fields.js"
  import SettingField from "../settings/SettingField.vue"

  defineProps({ fields: Array, values: Object, errors: Object, hideLabel: String })
  const emit = defineEmits(["change"])
</script>

<template>
  <div class="field-list">
    <SettingField
      v-for="field in fields"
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
