<script setup>
  import { ref, computed, watchEffect } from "vue"
  import { useRouter } from "vue-router"
  import Empty from "../kit/Empty.vue"
  import Failed from "../kit/Failed.vue"
  import Loading from "../kit/Loading.vue"
  import { loadServers } from "../lib/account.js"
  import { findCategory, findListField, useSections } from "../lib/settings.js"
  import CategoryPage from "./CategoryPage.vue"
  import ListPage from "./lists/ListPage.vue"
  import { pathTo } from "./paths.js"
  import SystemPage from "./SystemPage.vue"
  import AutoModRules from "./tools/AutoModRules.vue"
  import ButtonRolesSender from "./tools/ButtonRolesSender.vue"
  import EmbedSender from "./tools/EmbedSender.vue"
  import ModerationRecords from "./tools/ModerationRecords.vue"
  import RulesEmbedSender from "./tools/RulesEmbedSender.vue"

  const props = defineProps({ target: Object, page: String })

  const tools = { embed: EmbedSender, rulesEmbed: RulesEmbedSender, buttonRoles: ButtonRolesSender, records: ModerationRecords, autoMod: AutoModRules }

  const router = useRouter()
  const { sections, load } = useSections(props.target.id)

  const failed = ref(false)
  const category = computed(() => findCategory(sections.value, props.page))
  const found = computed(() => category.value?.pages.find(page => page.id === props.page))
  const back = computed(() => category.value ? { back: pathTo(props.target.id, category.value.id), backName: category.value.name } : { back: pathTo(props.target.id), backName: props.target.name })

  async function open() {
    failed.value = false
    try {
      await load()
    } catch (err) {
      if (err.status === 404) return loadServers()
      console.error(err)
      failed.value = true
    }
  }

  watchEffect(() => {
    const first = sections.value?.categories[0]
    if (!props.page && first) router.replace(pathTo(props.target.id, first.id))
  })

  if (!sections.value) open()
</script>

<template>
  <CategoryPage v-if="category && !found" :target="target" :category="category" />
  <component v-else-if="found?.tool" :is="tools[found.tool]" v-bind="back" :target="target" :page="found" />
  <SystemPage v-else-if="found && !findListField(found)" v-bind="back" :target="target" :page="found" />
  <ListPage v-else-if="sections && page" v-bind="back" :target="target" :page="page" :section="found" />
  <Empty v-else-if="sections && !sections.categories.length" plain>There are no settings you can change here.</Empty>
  <Failed v-else-if="failed" @retry="open">This page could not be loaded. Please try again later.</Failed>
  <Loading v-else />
</template>
