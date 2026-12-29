<script setup>
  import BotText from "./BotText.vue"
  import SettingField from "./SettingField.vue"
  import SettingsForm from "./SettingsForm.vue"
  import UsedBy from "./UsedBy.vue"
  import Panel from "../ui/Panel.vue"

  defineProps({ target: String, groups: Array })
</script>

<template>
  <SettingsForm v-slot="{ values, errors, change }" :target="target">
    <div class="columns" :class="{ previewed: $slots.preview }">
      <div>
        <section v-for="(group, i) of groups" :key="i" class="section">
          <div v-if="group.name" class="top">
            <h2>{{ group.name }}</h2>
            <BotText v-if="group.description" class="description" :text="group.description" />
            <UsedBy v-if="group.commands" :commands="group.commands" />
          </div>
          <Panel>
            <SettingField
              v-for="{ key, field, name, fieldName, description, commands } of group.rows"
              :key="key"
              class="row"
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
      <div v-if="$slots.preview" class="preview"><slot name="preview" :values="values" /></div>
    </div>
  </SettingsForm>
</template>

<style lang="stylus" scoped>
  .section + .section
    margin-top: 36px

  .top
    margin-bottom: 14px

  .row
    padding: 20px

    & + .row
      border-top: 1px solid var(--color-grey-lighter)

  h2
    margin: 0
    font-size: 1.4rem

  .description
    margin-top: 4px
    color: var(--dc-text-muted)

  .previewed
    display: grid
    grid-template-columns: minmax(0, 1fr)
    align-items: start
    gap: 24px

  .preview
    position: sticky
    top: calc(var(--header-height) + var(--menu-height))
    z-index: 3
    order: -1
    margin: -12px 0
    padding: 12px 0
    background-color: var(--color-grey)

  @container dashboard (min-width: 860px)
    .previewed
      grid-template-columns: minmax(0, 1fr) 440px

    .preview
      top: calc(var(--header-height) + var(--menu-height) + 20px)
      order: 0
      margin: 0
      padding: 0
</style>
