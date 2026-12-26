<script setup>
  import { computed } from "vue"
  import Button from "../ui/Button.vue"
  import SaveBar from "./SaveBar.vue"
  import { useSettings } from "../../lib/settings.js"
  import { useUnsavedGuard } from "../../lib/unsaved.js"

  const props = defineProps({ target: String })

  const { categories, ready, values, errors, failed, saving, changes, load, save, reset, change } = useSettings(props.target)

  const blocked = useUnsavedGuard(computed(() => changes.value.length > 0))

  load()
</script>

<template>
  <template v-if="ready">
    <form id="settings-form" @submit.prevent="save"><slot :categories="categories" :values="values" :errors="errors" :change="change" /></form>
    <SaveBar v-if="changes.length" form="settings-form" :saving="saving" :failed="failed" :blocked="blocked" @reset="reset" />
  </template>
  <div v-else-if="failed" class="failed">
    <p>Your settings couldn't be loaded. Please try again later.</p>
    <Button @click="load">Try again</Button>
  </div>
</template>
