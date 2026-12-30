<script setup>
  import { computed } from "vue"
  import SettingRow from "../../kit/SettingRow.vue"
  import BotText from "../BotText.vue"
  import Problem from "../Problem.vue"
  import UsedBy from "../UsedBy.vue"
  import { findInput } from "./inputs.js"

  const props = defineProps({ field: Object, name: String, description: String, commands: Array, error: Object, errors: Object, stacked: Boolean, hideName: Boolean })

  const value = defineModel()

  const problem = computed(() => props.error?.description ?? props.error?.title)
  const input = computed(() => findInput(props.field))
  const inline = computed(() => !!input.value?.inline)
  const named = computed(() => !props.hideName || !!props.description)
</script>

<template>
  <SettingRow :label="hideName ? undefined : name" :field="!inline" :stacked="stacked || hideName || input?.stacked">
    <template v-if="named" #about>
      <BotText v-if="description" :text="description" />
      <UsedBy v-if="commands" :commands="commands" />
      <a v-if="field.link" :href="field.link.url" target="_blank">{{ field.link.text }}</a>
      <Problem v-if="inline && problem" :text="problem" />
    </template>
    <component :is="input.component" v-if="input" v-model="value" v-bind="input.props(field, name, errors)" :invalid="inline ? null : !!error" />
    <p v-else class="unknown">This setting cannot be changed here yet</p>
    <Problem v-if="!inline && problem" :text="problem" />
  </SettingRow>
</template>

<style lang="stylus" scoped>
  a
    display: inline-block
    margin-top: var(--ui-space-1)
    color: var(--ui-blue-text)
    font: var(--ui-type-small)
    text-decoration: none

    &:hover
      text-decoration: underline

  .unknown
    margin: 0
    color: var(--ui-text-muted)
</style>
