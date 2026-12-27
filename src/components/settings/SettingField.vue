<script setup>
  import { computed } from "vue"
  import BotText from "./BotText.vue"
  import SettingRow from "./SettingRow.vue"
  import { findInput } from "./inputs.js"

  const props = defineProps({ field: Object, name: String, description: String, commands: Array, error: Object, errors: Object, stacked: Boolean, hideName: Boolean })

  const value = defineModel()

  const problem = computed(() => props.error?.description ?? props.error?.title)
  const input = computed(() => findInput(props.field))
</script>

<template>
  <SettingRow :name="hideName ? undefined : name" :description="description" :commands="commands" :link="field.link" :stacked="stacked || input?.stacked" :inline="input?.inline">
    <component :is="input.component" v-if="input" v-model="value" v-bind="input.props(field, name, errors)" :invalid="input.inline ? null : !!error" />
    <div v-else class="unknown">This setting can't be changed here yet</div>
    <BotText v-if="problem" class="error" role="alert" :text="problem" />
  </SettingRow>
</template>

<style lang="stylus" scoped>
  .unknown
    color: var(--dc-text-muted)

  .error
    margin-top: 8px
    color: var(--dc-required)
</style>
