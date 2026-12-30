<script setup>
  import { reactive } from "vue"
  import Button from "../../../kit/Button.vue"
  import Panel from "../../../kit/Panel.vue"
  import SettingRow from "../../../kit/SettingRow.vue"
  import Toggle from "../../../kit/Toggle.vue"
  import SectionHead from "../SectionHead.vue"
  import { settings } from "../data.js"

  const state = reactive(Object.fromEntries(settings.map(setting => [setting.key, setting.on])))
</script>

<template>
  <section class="home-section">
    <div class="frame-column">
      <div class="text">
        <SectionHead label="Dashboard" title="Set it up from the dashboard" text="Change the settings for logs, join messages, tickets, and the other server features from your browser. It also has an embed builder with a live preview." />
        <Button secondary to="/dashboard">Open the dashboard</Button>
      </div>
      <Panel class="preview">
        <SettingRow v-for="setting in settings" :key="setting.key" :label="setting.label" :description="setting.description">
          <Toggle v-model="state[setting.key]" :aria-label="setting.label" />
        </SettingRow>
      </Panel>
    </div>
  </section>
</template>

<style lang="stylus" scoped>
  .frame-column
    display: grid
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr)
    align-items: center
    gap: var(--ui-space-7) var(--ui-space-9)

  .text
    max-width: 520px

    .section-head
      margin-bottom: var(--ui-space-7)

  .preview
    justify-self: end
    width: 100%
    max-width: 560px

  @media (max-width: 900px)
    .frame-column
      grid-template-columns: minmax(0, 1fr)

    .text
      max-width: none

    .preview
      justify-self: start
</style>
