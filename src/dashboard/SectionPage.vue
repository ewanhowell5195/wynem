<script setup>
  import { ref, computed, watch, watchEffect } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import Button from "../kit/Button.vue"
  import Empty from "../kit/Empty.vue"
  import Failed from "../kit/Failed.vue"
  import Loading from "../kit/Loading.vue"
  import { loadServers } from "../lib/account.js"
  import { findCategory, findListField, findPage, loadPages, useSections } from "../lib/settings.js"
  import { notFound } from "../router.js"
  import CategoryPage from "./CategoryPage.vue"
  import ListPage from "./lists/ListPage.vue"
  import NoAccess from "./NoAccess.vue"
  import { pathTo } from "./paths.js"
  import SystemPage from "./SystemPage.vue"
  import AutoModRules from "./tools/AutoModRules.vue"
  import ButtonRolesSender from "./tools/ButtonRolesSender.vue"
  import EmbedSender from "./tools/EmbedSender.vue"
  import ModerationRecords from "./tools/ModerationRecords.vue"
  import RulesEmbedSender from "./tools/RulesEmbedSender.vue"

  const props = defineProps({ target: Object, page: String })

  const tools = { embed: EmbedSender, rulesEmbed: RulesEmbedSender, buttonRoles: ButtonRolesSender, records: ModerationRecords, autoMod: AutoModRules }

  const scope = props.target.id === "personal" ? "user" : "server"

  const route = useRoute()
  const router = useRouter()
  const { sections, load } = useSections(props.target.id)

  const failed = ref(false)
  const denied = ref()
  const category = computed(() => findCategory(sections.value, props.page))
  const found = computed(() => category.value?.pages.find(page => page.id === props.page))
  const back = computed(() => category.value ? { back: pathTo(props.target.id, category.value.id), backName: category.value.name } : { back: pathTo(props.target.id), backName: props.target.name })

  async function open() {
    failed.value = false
    try {
      await load()
      if (!props.page || !sections.value || category.value || !await loadPages()) return
      const page = findPage(props.page)
      if (!page?.scopes.includes(scope)) return notFound(route)
      denied.value = page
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

  watch(category, () => category.value || open())

  if (props.page ? !category.value : !sections.value) open()
</script>

<template>
  <CategoryPage v-if="category && !found" :target="target" :category="category" />
  <component v-else-if="found?.tool" :is="tools[found.tool]" v-bind="back" :target="target" :page="found" />
  <SystemPage v-else-if="found && !findListField(found)" v-bind="back" :target="target" :page="found" />
  <ListPage v-else-if="found" v-bind="back" :target="target" :page="page" :section="found" />
  <Empty v-else-if="sections && !sections.categories.length" plain>There are no settings you can change here.</Empty>
  <NoAccess v-else-if="denied" title="You cannot view this page">
    You do not have permission to view the {{ denied.name }} page in {{ target.name }}.
    <template v-if="scope === 'server'" #actions><Button :to="pathTo(page)">Choose another server</Button></template>
  </NoAccess>
  <Failed v-else-if="failed" @retry="open">This page could not be loaded. Please try again later.</Failed>
  <Loading v-else />
</template>
