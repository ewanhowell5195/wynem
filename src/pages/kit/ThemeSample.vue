<script setup>
  import { reactive } from "vue"
  import Button from "../../kit/Button.vue"
  import Checkbox from "../../kit/Checkbox.vue"
  import Chip from "../../kit/Chip.vue"
  import ChoiceBar from "../../kit/ChoiceBar.vue"
  import Notice from "../../kit/Notice.vue"
  import Panel from "../../kit/Panel.vue"
  import Select from "../../kit/Select.vue"
  import SettingRow from "../../kit/SettingRow.vue"
  import Slider from "../../kit/Slider.vue"
  import TextInput from "../../kit/TextInput.vue"
  import Toggle from "../../kit/Toggle.vue"

  defineProps({ theme: String, title: String, text: String })

  const state = reactive({ name: "Wynem", channel: "mod-log", logs: true, quoting: false, dm: true, action: "Warn", volume: 60 })
</script>

<template>
  <div class="sample" :class="`ui-${theme}`">
    <div>
      <h3 class="ui-heading">{{ title }} <code class="ui-code">ui-{{ theme }}</code></h3>
      <p v-if="text" class="ui-small">{{ text }}</p>
    </div>
    <div class="row">
      <Button>Save changes</Button>
      <Button secondary>Cancel</Button>
      <Button ghost>Learn more</Button>
      <Button danger>Delete</Button>
      <Button ghost danger>Reset</Button>
    </div>
    <div class="fields">
      <TextInput v-model="state.name" label="Nickname" help="Shown in this server only." />
      <Select v-model="state.channel" label="Log channel" prefix="#" :options="['mod-log', 'general', 'staff-chat']" />
    </div>
    <div class="row wide">
      <Toggle v-model="state.logs" />
      <Checkbox v-model="state.dm">Send a DM</Checkbox>
      <ChoiceBar v-model="state.action" label="Action" :options="['Off', 'Warn', 'Ban']" />
      <Chip colour="#E67E22">Moderator</Chip>
      <code class="ui-code">/help</code>
    </div>
    <Slider v-model="state.volume" class="slider" />
    <Panel>
      <SettingRow label="Message quoting" description="Quote a message whenever its link is sent.">
        <Toggle v-model="state.quoting" />
      </SettingRow>
      <SettingRow label="Logs" description="Keep a record of everything that happens in your server.">
        <Button small secondary>Set up</Button>
      </SettingRow>
    </Panel>
    <Notice title="Wynem is missing a permission">Give Wynem the Manage Roles permission so it can mute members.</Notice>
    <slot></slot>
  </div>
</template>

<style lang="stylus" scoped>
  .sample
    display: flex
    flex-direction: column
    gap: var(--ui-space-5)
    min-width: 0
    padding: var(--ui-space-6)
    border-radius: var(--ui-radius-panel)

  h3, p
    margin: 0

  .row
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: var(--ui-space-3)

    &.wide
      gap: var(--ui-space-3) var(--ui-space-6)

  .fields
    display: grid
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr))
    gap: var(--ui-space-5)

  .slider
    max-width: 320px

  @media (max-width: 600px)
    .sample
      padding: var(--ui-space-4)
</style>
