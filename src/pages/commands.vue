<script setup>
  import { computed, onBeforeUnmount, ref, watch } from "vue"
  import { useRoute } from "vue-router"
  import CategoryPage from "../commands/CategoryPage.vue"
  import CommandPage from "../commands/CommandPage.vue"
  import CommandSearch from "../commands/CommandSearch.vue"
  import CommandsHome from "../commands/CommandsHome.vue"
  import ContextPage from "../commands/ContextPage.vue"
  import SearchResults from "../commands/SearchResults.vue"
  import { categoryIcon, categoryName, contextCommands } from "../commands/names.js"
  import { loadUsage, usage } from "../commands/usage.js"
  import SideNav from "../frame/SideNav.vue"
  import SidebarLayout from "../frame/SidebarLayout.vue"
  import Failed from "../kit/Failed.vue"
  import { data, findPage, pathToCategory } from "../lib/commands.js"
  import { gtag } from "../lib/visits.js"
  import { router, silentReplace } from "../router.js"

  const props = defineProps({ path: String })

  const route = useRoute()

  const search = ref("")
  let saved, addressTimer, visitTimer

  const page = computed(() => data.value && findPage(props.path))
  const category = computed(() => page.value.type === "command" ? data.value.commands[page.value.id].category : page.value.path ?? [])
  const current = computed(() => page.value.type === "context" ? contextCommands.path : pathToCategory(category.value))

  function listPages(categories, path) {
    return Object.entries(categories ?? {}).flatMap(([id, child]) => [{ name: categoryName(id), to: pathToCategory(path.concat(id)), nested: path.length > 1 }].concat(category.value[path.length] === id ? listPages(child.categories, path.concat(id)) : []))
  }

  const groups = computed(() => Object.entries(data.value.categories).map(([id, { categories }]) => ({
    name: categoryName(id),
    icon: categoryIcon(id),
    to: pathToCategory([id]),
    pages: category.value[0] === id ? listPages(categories, [id]) : []
  })).concat({ name: contextCommands.name, icon: contextCommands.icon, to: contextCommands.path }))

  function clearTimers() {
    clearTimeout(addressTimer)
    clearTimeout(visitTimer)
  }

  const retry = () => router.replace({ path: route.path, query: route.query, force: true })

  function saveSearch(text) {
    saved = text
    silentReplace({ path: route.path, query: text ? { search: text } : {} })
  }

  watch(() => [route.path, route.query.search ?? ""], ([path, text], [lastPath] = []) => {
    if (path === lastPath && text === saved) return
    clearTimers()
    saved = search.value = text
  }, { immediate: true })

  watch(search, value => {
    const text = value.trim()
    clearTimers()
    if (text === saved) return
    addressTimer = setTimeout(saveSearch, 300, text)
    if (text) visitTimer = setTimeout(() => gtag("event", "search", { search_term: `Command: ${text}` }), 1000)
  })

  if (!import.meta.env.SSR && !usage.value) loadUsage()

  onBeforeUnmount(clearTimers)
</script>

<template>
  <Failed v-if="!page" @retry="retry">The commands could not be loaded.</Failed>
  <CommandsHome v-else-if="page.type === 'home'" v-model:search="search" />
  <SidebarLayout v-else-if="page.type" label="Command categories">
    <template #nav><SideNav :groups="groups" :current="current" label="Command categories" /></template>
    <template #bar><span>{{ page.type === "context" ? contextCommands.name : categoryName(category[0]) }}</span></template>
    <CommandSearch v-model="search" />
    <SearchResults v-if="search.trim()" :query="search" />
    <CategoryPage v-else-if="page.type === 'category'" :key="current" :path="page.path" />
    <CommandPage v-else-if="page.type === 'command'" :key="page.id" :id="page.id" />
    <ContextPage v-else />
  </SidebarLayout>
</template>

<style lang="stylus" scoped>
  form
    margin-bottom: var(--ui-space-6)
</style>
