<script setup>
  import ExportData from "./ExportData.vue"
  import PageHeading from "./PageHeading.vue"
  import SettingsForm from "../settings/SettingsForm.vue"
  import SettingSystem from "../settings/SettingSystem.vue"
  import Columns from "../ui/Columns.vue"
  import Section from "../ui/Section.vue"

  defineProps({ server: Object })

  const sizeOf = system => system.fields.length === 1 ? 1 : system.fields.length + 1

  const sectionsOf = categories => categories.map(({ name, systems }) => ({ name, systems, size: 1 + systems.reduce((size, system) => size + sizeOf(system), 0) })).concat({ name: "Data", size: 2 })
</script>

<template>
  <div class="server-settings">
    <PageHeading :title="server.name" :server="server" back="/dashboard" back-name="all servers" />
    <SettingsForm v-slot="{ sections, values, errors, change }" :target="server.id">
      <p v-if="!sections.categories.length">{{ sections.pages.length ? "Choose a page from the menu to change its settings." : "There are no settings you can change here." }}</p>
      <Columns v-slot="{ item }" :items="sectionsOf(sections.categories)">
        <ExportData v-if="item.name === 'Data'" :target="server.id" />
        <Section v-else :title="item.name">
          <SettingSystem v-for="system of item.systems" :key="system.id" :system="system" :values="values" :errors="errors" @change="change" />
        </Section>
      </Columns>
    </SettingsForm>
  </div>
</template>

<style lang="stylus" scoped>
  .server-settings
    display: contents

  p
    margin: 0
</style>
