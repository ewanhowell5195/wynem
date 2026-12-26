<script setup>
  import { computed } from "vue"
  import SettingField from "./SettingField.vue"
  import { pageField } from "../../lib/settings.js"

  const props = defineProps({ system: Object, values: Object, errors: Object })
  const emit = defineEmits(["change"])

  const single = computed(() => props.system.fields.length === 1)
</script>

<template>
  <div v-if="system.page" class="system">
    <SettingField :field="pageField(system)" :name="system.name" :description="system.description" />
  </div>
  <div v-else class="system">
    <div v-if="!single">
      <div class="name">{{ system.name }}</div>
      <div v-if="system.description" class="description">{{ system.description }}</div>
    </div>
    <SettingField
      v-for="field of system.fields"
      :key="field.id"
      :field="field"
      :name="single ? system.name : field.label"
      :description="single ? system.description : field.description"
      :error="errors[`${system.id}.${field.id}`]"
      :errors="errors[`${system.id}.${field.id}`]?.items"
      :model-value="values[`${system.id}.${field.id}`]"
      @update:model-value="emit('change', `${system.id}.${field.id}`, $event)"
    />
  </div>
</template>

<style lang="stylus" scoped>
  .system
    display: flex
    flex-direction: column
    gap: 20px
    padding: 20px

    & + &
      border-top: 1px solid var(--color-grey-lighter)

  .name
    font-size: 1.1rem
    font-weight: 700

  .description
    margin-top: 4px
    color: var(--dc-text-muted)
</style>
