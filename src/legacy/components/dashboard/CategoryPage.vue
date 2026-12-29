<script setup>
  import { computed } from "vue"
  import ExportData from "./ExportData.vue"
  import PageHeading from "./PageHeading.vue"
  import PageLinks from "./PageLinks.vue"
  import ResetData from "./ResetData.vue"
  import AppearancePreview from "../previews/AppearancePreview.vue"
  import BotText from "../settings/BotText.vue"
  import SettingList from "../settings/SettingList.vue"
  import Panel from "../ui/Panel.vue"
  import { findOnlySystem, makeGroups } from "../../lib/groups.js"

  const props = defineProps({ target: Object, category: Object })

  const previews = { appearance: AppearancePreview }

  const preview = computed(() => props.category.preview && previews[props.category.id])
  const only = computed(() => findOnlySystem(props.category))
  const groups = computed(() => makeGroups(props.category))
</script>

<template>
  <div class="category-page">
    <PageHeading :title="category.name" back="/dashboard" back-name="all servers">
      <BotText v-if="only" class="about" :text="only.description" />
    </PageHeading>
    <PageLinks v-if="category.pages.length" :pages="category.pages" :path="`/dashboard/${target.id}`" />
    <SettingList v-if="groups.length" :target="target.id" :groups="groups">
      <template v-if="preview" #preview="{ values }"><component :is="preview" :values="values" :current="category.preview" /></template>
    </SettingList>
    <Panel v-if="category.canExport || category.canReset" class="data">
      <ExportData v-if="category.canExport" :target="target.id" />
      <ResetData v-if="category.canReset" :target="target" />
    </Panel>
  </div>
</template>

<style lang="stylus" scoped>
  .category-page
    display: contents

  .about
    margin-top: 4px
    color: var(--dc-text-muted)

  .data > :deep(.row + .row)
    border-top: 1px solid var(--color-grey-lighter)
</style>
