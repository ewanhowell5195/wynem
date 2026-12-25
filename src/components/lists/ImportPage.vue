<script setup>
  import { ref, computed } from "vue"
  import { useRoute } from "vue-router"
  import EntryList from "./EntryList.vue"
  import PageHeading from "../dashboard/PageHeading.vue"
  import ServerIcon from "../dashboard/ServerIcon.vue"
  import Button from "../ui/Button.vue"
  import Card from "../ui/Card.vue"
  import Dropdown from "../ui/Dropdown.vue"
  import SearchBar from "../ui/SearchBar.vue"
  import { notFound } from "../../router.js"
  import { useList } from "../../lib/lists.js"

  const props = defineProps({ target: Object, page: String })

  const route = useRoute()
  const { details, loadSources } = useList(props.target.id, props.page)

  const path = `/dashboard/${props.target.id}/${props.page}`

  const sources = ref()
  const failed = ref(false)
  const search = ref("")

  const query = computed(() => search.value.toLowerCase().trim())
  const matches = entry => [entry.name, entry.values.description].some(text => text.toLowerCase().includes(query.value))
  const own = computed(() => {
    const { name, actions, entries } = details.value
    return { id: props.target.id, name: props.target.id === "personal" ? name : props.target.name, icon: props.target.icon, entries: actions.includes("add") ? entries : [], own: true }
  })
  const groups = computed(() => [own.value].concat(sources.value).filter(source => source.entries.length))
  const found = computed(() => groups.value.map(source => Object.assign({}, source, { entries: source.name.toLowerCase().includes(query.value) ? source.entries : source.entries.filter(matches) })).filter(source => source.entries.length))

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
  <div class="import">
    <PageHeading :title="details && `Import a ${details.item}`" :back="path" :back-name="details?.name">
      <p v-if="details">Copy a {{ details.item }} from your own, or from another server that you and Wynem are both in. Choosing one that's already here duplicates it.</p>
    </PageHeading>
    <template v-if="sources">
      <template v-if="groups.length">
        <SearchBar v-model="search" :placeholder="`Search ${details.item}s and servers...`" />
        <div class="sources">
          <Dropdown v-for="source of found" :key="source.id" :title="source.name" :note="`${source.entries.length} ${details.item}${source.entries.length === 1 ? '' : 's'}`" :expanded="!!query || groups.length === 1">
            <template #icon><ServerIcon :server="source" small /></template>
            <EntryList :entries="source.entries" :types="details.types" :path="source.own ? `${path}/duplicate` : `${path}/import/${source.id}`" :icon="source.own ? 'copy' : undefined" />
          </Dropdown>
        </div>
        <div v-if="!found.length" class="no-results">Nothing matched your search</div>
      </template>
      <Card v-else class="empty">There is nothing to import yet</Card>
    </template>
    <div v-else-if="failed" class="failed">
      <p>This page couldn't be loaded. Please try again later.</p>
      <Button @click="open">Try again</Button>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  p
    margin: 4px 0 0
    color: var(--dc-text-muted)

  .search
    margin: 0 0 24px

  .sources
    display: flex
    flex-direction: column
    gap: 12px

  .empty
    padding: 40px 20px
    text-align: center
    color: var(--dc-text-muted)

  .no-results
    padding: 40px 0
    text-align: center
    font-size: 1.4rem
    opacity: .75
</style>
