<script setup>
  import { computed } from "vue"
  import Failed from "../../kit/Failed.vue"
  import Loading from "../../kit/Loading.vue"
  import { useSettings } from "../../lib/settings.js"
  import { useUnsavedGuard } from "../../lib/unsaved.js"
  import FormBar from "../FormBar.vue"

  const props = defineProps({ target: String })

  const { ready, values, errors, failed, saving, changes, load, save, reset, change } = useSettings(props.target)

  const blocked = useUnsavedGuard(computed(() => changes.value.length > 0))

  load()
</script>

<template>
  <template v-if="ready">
    <form id="settings-form" @submit.prevent="save"><slot :values="values" :errors="errors" :change="change"></slot></form>
    <FormBar v-if="changes.length" form="settings-form" :saving="saving" :failed="failed" :blocked="blocked" @reset="reset" />
  </template>
  <Failed v-else-if="failed" @retry="load">Your settings could not be loaded. Please try again later.</Failed>
  <Loading v-else />
</template>

<style lang="stylus" scoped>
  form:not(:last-child)
    margin-bottom: var(--ui-space-8)
</style>
