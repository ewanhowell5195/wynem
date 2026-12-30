<script setup>
  import { computed } from "vue"
  import Panel from "../kit/Panel.vue"
  import { findOnlySystem, makeGroups } from "../lib/groups.js"
  import BotText from "./BotText.vue"
  import ExportData from "./ExportData.vue"
  import PageHeading from "./PageHeading.vue"
  import PageLinks from "./PageLinks.vue"
  import AppearancePreview from "./previews/AppearancePreview.vue"
  import ResetData from "./ResetData.vue"
  import SettingList from "./settings/SettingList.vue"

  const props = defineProps({ target: Object, category: Object })

  const previews = { appearance: AppearancePreview }

  const preview = computed(() => props.category.preview && previews[props.category.id])
  const only = computed(() => findOnlySystem(props.category))
  const groups = computed(() => makeGroups(props.category))
</script>

<template>
  <PageHeading :title="category.name"><BotText v-if="only" :text="only.description" /></PageHeading>
  <PageLinks v-if="category.pages.length" :pages="category.pages" :target="target.id" />
  <SettingList v-if="groups.length" :target="target.id" :groups="groups">
    <template v-if="preview" #preview="{ values }"><component :is="preview" :values="values" :current="category.preview" /></template>
  </SettingList>
  <Panel v-if="category.canExport || category.canReset">
    <ExportData v-if="category.canExport" :target="target.id" />
    <ResetData v-if="category.canReset" :target="target" />
  </Panel>
</template>
