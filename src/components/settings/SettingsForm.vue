<script setup>
  import { computed } from "vue"
  import Button from "../ui/Button.vue"
  import Section from "../ui/Section.vue"
  import SaveBar from "./SaveBar.vue"
  import SettingSystem from "./SettingSystem.vue"
  import { useSettings } from "../../lib/settings.js"
  import { useUnsavedGuard } from "../../lib/unsaved.js"

  const props = defineProps({ target: String })

  const { categories, ready, values, errors, failed, saving, changes, load, save, reset, change } = useSettings(props.target)

  const blocked = useUnsavedGuard(computed(() => changes.value.length > 0))

  load()
</script>

<template>
  <template v-if="ready">
    <p v-if="!categories.length">There are no settings you can change here.</p>
    <form id="settings-form" @submit.prevent="save">
      <Section v-for="category of categories" :key="category.name" :title="category.name">
        <SettingSystem v-for="system of category.systems" :key="system.id" :system="system" :values="values" :errors="errors" @change="change" />
      </Section>
      <slot />
    </form>
    <SaveBar v-if="changes.length" form="settings-form" :saving="saving" :failed="failed" :blocked="blocked" @reset="reset" />
  </template>
  <div v-else-if="failed" class="failed">
    <p>Your settings couldn't be loaded. Please try again later.</p>
    <Button @click="load">Try again</Button>
  </div>
</template>

<style lang="stylus" scoped>
  form
    display: grid
    grid-template-columns: repeat(auto-fit, minmax(@css { min(100%, 480px) }, 1fr))
    align-items: start
    gap: 24px

  p
    margin-top: 0
</style>
