<script setup>
  import { computed } from "vue"
  import Button from "../ui/Button.vue"
  import Card from "../ui/Card.vue"
  import SaveBar from "./SaveBar.vue"
  import SettingSystem from "./SettingSystem.vue"
  import { useSettings } from "../../lib/settings.js"
  import { useUnsavedGuard } from "../../lib/unsaved.js"

  const props = defineProps({ target: String })

  const { categories, values, errors, failed, saving, changes, load, save, reset, change } = useSettings(props.target)

  const blocked = useUnsavedGuard(computed(() => changes.value.length > 0))

  load()
</script>

<template>
  <form v-if="categories" id="settings-form" @submit.prevent="save">
    <section v-for="category of categories" :key="category.name">
      <h2>{{ category.name }}</h2>
      <Card>
        <SettingSystem v-for="system of category.systems" :key="system.id" :system="system" :values="values" :errors="errors" @change="change" />
      </Card>
    </section>
    <p v-if="!categories.length">There are no settings you can change here.</p>
    <slot />
    <Teleport to="body">
      <SaveBar v-if="changes.length" form="settings-form" :saving="saving" :failed="failed" :blocked="blocked" @reset="reset" />
    </Teleport>
  </form>
  <div v-else-if="failed" class="failed">
    <p>Your settings couldn't be loaded. Please try again later.</p>
    <Button @click="load">Try again</Button>
  </div>
</template>

<style lang="stylus" scoped>
  form
    padding-bottom: 80px

  h2
    font-size: 1.8rem
    margin: 32px 0 12px
    text-shadow: -3px 3px 1px var(--color-text-shadow)
</style>
