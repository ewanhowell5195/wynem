<script setup>
  import Panel from "../../kit/Panel.vue"
  import BotText from "../BotText.vue"
  import Sticky from "../Sticky.vue"
  import UsedBy from "../UsedBy.vue"
  import SettingField from "./SettingField.vue"
  import SettingsForm from "./SettingsForm.vue"

  defineProps({ target: String, groups: Array })
</script>

<template>
  <SettingsForm v-slot="{ values, errors, change }" :target="target">
    <div class="setting-list" :class="{ previewed: $slots.preview }">
      <div class="groups">
        <section v-for="(group, i) in groups" :key="i">
          <div v-if="group.name" class="top">
            <h2 class="ui-heading">{{ group.name }}</h2>
            <BotText v-if="group.description" :text="group.description" />
            <UsedBy v-if="group.commands" :commands="group.commands" />
          </div>
          <Panel>
            <SettingField
              v-for="{ key, field, name, fieldName, description, commands } in group.rows"
              :key="key"
              :field="field"
              :name="fieldName"
              :hide-name="!name"
              :description="description"
              :commands="commands"
              :error="errors[key]"
              :errors="errors[key]?.items"
              :model-value="values[key]"
              @update:model-value="change(key, $event)"
            />
          </Panel>
        </section>
      </div>
      <Sticky v-if="$slots.preview" class="preview"><slot name="preview" :values="values"></slot></Sticky>
    </div>
  </SettingsForm>
</template>

<style lang="stylus" scoped>
  section + section
    margin-top: var(--ui-space-8)

  .top
    margin-bottom: var(--ui-space-3)

  h2
    margin: 0

  .previewed
    display: grid
    grid-template-columns: minmax(0, 1fr)
    align-items: start
    gap: var(--ui-space-5)

    .groups
      container-type: inline-size

      &:has(.control.open)
        position: relative
        z-index: 6

  .preview
    order: -1

  @container dashboard (min-width: 860px)
    .previewed
      grid-template-columns: minmax(0, 1fr) 380px

    .preview
      order: 0
</style>
