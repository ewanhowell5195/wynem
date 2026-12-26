<script setup>
  import { computed } from "vue"
  import BotText from "./BotText.vue"
  import SettingField from "./SettingField.vue"
  import SettingsForm from "./SettingsForm.vue"
  import Columns from "../ui/Columns.vue"
  import Section from "../ui/Section.vue"
  import { groupFields } from "../../lib/fields.js"

  const props = defineProps({ target: String, page: String, systems: Array })

  const isTitled = system => props.systems.length > 1 || system.name !== props.page
  const isSingle = system => system.fields.length === 1
  const rowOf = (system, field, { label, description } = {}) => ({ key: `${system.id}.${field.id}`, field, label, name: label ?? system.name, description })

  function groupsOf(system) {
    const titled = isTitled(system)
    return groupFields(system.fields).map(({ name, fields }) => ({
      name: name ?? (titled ? system.name : undefined),
      description: titled ? system.description : undefined,
      rows: fields.map(field => rowOf(system, field, titled && isSingle(system) ? undefined : field))
    }))
  }

  const groups = computed(() => {
    if (props.systems.every(system => isTitled(system) && isSingle(system))) return [{ rows: props.systems.map(system => rowOf(system, system.fields[0], { label: system.name, description: system.description })) }]
    return props.systems.flatMap(groupsOf).map(group => Object.assign(group, { size: group.rows.length + 1 }))
  })
</script>

<template>
  <SettingsForm v-slot="{ values, errors, change }" :target="target">
    <Columns v-slot="{ item: group }" :items="groups">
      <Section :title="group.name">
        <div class="fields">
          <BotText v-if="group.description" class="description" :text="group.description" />
          <SettingField
            v-for="{ key, field, label, name, description } of group.rows"
            :key="key"
            :field="field"
            :name="name"
            :hide-name="!label"
            :description="description"
            :error="errors[key]"
            :errors="errors[key]?.items"
            :model-value="values[key]"
            @update:model-value="change(key, $event)"
          />
        </div>
      </Section>
    </Columns>
  </SettingsForm>
</template>

<style lang="stylus" scoped>
  .description
    color: var(--dc-text-muted)

  .fields
    display: flex
    flex-direction: column
    gap: 20px
    padding: 20px
</style>
