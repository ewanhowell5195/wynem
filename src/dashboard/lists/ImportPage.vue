<script setup>
  import { ref, computed } from "vue"
  import { useRoute } from "vue-router"
  import Collapsible from "../../kit/Collapsible.vue"
  import Empty from "../../kit/Empty.vue"
  import Failed from "../../kit/Failed.vue"
  import Loading from "../../kit/Loading.vue"
  import TextInput from "../../kit/TextInput.vue"
  import { matchesSearch, useList } from "../../lib/lists.js"
  import { notFound } from "../../router.js"
  import BotText from "../BotText.vue"
  import PageHeading from "../PageHeading.vue"
  import { pathTo } from "../paths.js"
  import ServerIcon from "../ServerIcon.vue"
  import EntryList from "./EntryList.vue"

  const props = defineProps({ target: Object, page: String })

  const route = useRoute()
  const { details, loadSources } = useList(props.target.id, props.page)

  const path = pathTo(props.target.id, props.page)

  const sources = ref()
  const failed = ref(false)
  const search = ref("")

  const query = computed(() => search.value.toLowerCase().trim())

  const own = computed(() => {
    const { name, actions, entries } = details.value
    return { id: props.target.id, name: props.target.id === "personal" ? name : props.target.name, icon: props.target.icon, entries: actions.includes("add") ? entries : [], own: true }
  })
  const groups = computed(() => [own.value].concat(sources.value).filter(source => source.entries.length))
  const found = computed(() => groups.value.map(source => Object.assign({}, source, { entries: source.name.toLowerCase().includes(query.value) ? source.entries : source.entries.filter(entry => matchesSearch(entry, query.value)) })).filter(source => source.entries.length))

  async function open() {
    failed.value = false
    try {
      sources.value = (await loadSources())?.sources
    } catch (err) {
      if ([403, 404].includes(err.status)) return notFound(route)
      console.error(err)
      failed.value = true
    }
  }

  open()
</script>

<template>
  <PageHeading :title="details && `Import a ${details.item}`" :back="path" :back-name="details?.name">
    <BotText v-if="details" :text="`Copy a ${details.item} from your own, or from another server that you and Wynem are both in. Choosing one that is already here duplicates it.`" />
  </PageHeading>
  <template v-if="sources">
    <template v-if="groups.length">
      <div class="search"><TextInput v-model="search" icon="search" clearable :placeholder="`Search ${details.item}s and servers`" :aria-label="`Search ${details.item}s and servers`" /></div>
      <div class="sources">
        <Collapsible v-for="source in found" :key="source.id" :title="source.name" :detail="`${source.entries.length} ${details.item}${source.entries.length === 1 ? '' : 's'}`" :expanded="!!query || groups.length === 1">
          <template #icon><ServerIcon :server="source" small /></template>
          <EntryList :groups="[{ entries: source.entries }]" :columns="details.columns" :types="details.types" :path="source.own ? `${path}/duplicate` : `${path}/import/${source.id}`" :icon="source.own ? 'copy' : undefined" />
        </Collapsible>
      </div>
      <Empty v-if="!found.length">Nothing matched your search</Empty>
    </template>
    <Empty v-else>There is nothing to import yet</Empty>
  </template>
  <Failed v-else-if="failed" @retry="open">This page could not be loaded. Please try again later.</Failed>
  <Loading v-else />
</template>

<style lang="stylus" scoped>
  .search
    margin-bottom: var(--ui-space-4)

  .sources
    display: flex
    flex-direction: column
    gap: var(--ui-space-3)
</style>
