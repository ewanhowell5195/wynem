<script setup>
  import BotText from "./BotText.vue"
  import SettingField from "./SettingField.vue"
  import SettingsForm from "./SettingsForm.vue"
  import UsedBy from "./UsedBy.vue"
  import Columns from "../ui/Columns.vue"
  import Section from "../ui/Section.vue"

  defineProps({ target: String, cards: Array, halves: Boolean })

  const sizeOf = card => Object.assign({ size: card.rows.length + 1 }, card)
</script>

<template>
  <SettingsForm v-slot="{ values, errors, change }" :target="target">
    <Columns v-slot="{ item: card }" :items="cards.map(sizeOf)" :halves="halves">
      <Section :title="card.name">
        <div class="fields">
          <div v-if="card.description">
            <BotText class="description" :text="card.description" />
            <UsedBy v-if="card.commands" :commands="card.commands" />
          </div>
          <SettingField
            v-for="{ key, field, label, name, description, commands } of card.rows"
            :key="key"
            :field="field"
            :name="name"
            :hide-name="!label"
            :description="description"
            :commands="commands"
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
