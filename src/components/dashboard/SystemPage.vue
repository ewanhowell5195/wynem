<script setup>
  import { computed } from "vue"
  import PageHeading from "./PageHeading.vue"
  import BotText from "../settings/BotText.vue"
  import SettingField from "../settings/SettingField.vue"
  import SettingsForm from "../settings/SettingsForm.vue"
  import Columns from "../ui/Columns.vue"
  import Section from "../ui/Section.vue"
  import { groupFields } from "../../lib/fields.js"

  const props = defineProps({ target: Object, system: Object })

  const groups = computed(() => groupFields(props.system.fields).map(group => Object.assign(group, { size: group.fields.length + 1 })))
  const keyOf = field => `${props.system.id}.${field.id}`
</script>

<template>
  <div class="system-page">
    <PageHeading :title="system.name" :back="`/dashboard/${target.id}`" :back-name="target.name">
      <BotText class="about" :text="system.description" />
    </PageHeading>
    <SettingsForm v-slot="{ values, errors, change }" :target="target.id">
      <Columns v-slot="{ item: group }" :items="groups">
        <Section :title="group.name">
          <div class="fields">
            <SettingField
              v-for="field of group.fields"
              :key="field.id"
              :field="field"
              :name="field.label ?? system.name"
              :hide-name="!field.label"
              :description="field.description"
              :error="errors[keyOf(field)]"
              :errors="errors[keyOf(field)]?.items"
              :model-value="values[keyOf(field)]"
              @update:model-value="change(keyOf(field), $event)"
            />
          </div>
        </Section>
      </Columns>
    </SettingsForm>
  </div>
</template>

<style lang="stylus" scoped>
  .system-page
    display: contents

  .about
    margin-top: 4px
    color: var(--dc-text-muted)

  .fields
    display: flex
    flex-direction: column
    gap: 20px
    padding: 20px
</style>
