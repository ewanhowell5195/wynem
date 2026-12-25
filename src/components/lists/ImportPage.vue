<script setup>
  import { ref, computed } from "vue"
  import { useRoute } from "vue-router"
  import EntryList from "./EntryList.vue"
  import PageHeading from "../dashboard/PageHeading.vue"
  import ServerIcon from "../dashboard/ServerIcon.vue"
  import Button from "../ui/Button.vue"
  import Card from "../ui/Card.vue"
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
  const found = computed(() => sources.value.map(source => Object.assign({}, source, { entries: source.name.toLowerCase().includes(query.value) ? source.entries : source.entries.filter(matches) })).filter(source => source.entries.length))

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
  <div class="page">
    <PageHeading :title="details && `Import a ${details.item}`" :back="path" :back-name="details?.name ?? 'Back'" />
    <template v-if="sources">
      <p>Copy a {{ details.item }} from your own settings, or from another server that you and Wynem are both in.</p>
      <template v-if="sources.length">
        <SearchBar v-model="search" :placeholder="`Search ${details.item}s and servers...`" />
        <section v-for="source of found" :key="source.id">
          <h2><ServerIcon :server="source" /><span>{{ source.name }}</span></h2>
          <EntryList :entries="source.entries" :types="details.types" :path="`${path}/import/${source.id}`" />
        </section>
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
  .page
    max-width: 800px
    margin: 0 auto

  h2
    display: flex
    align-items: center
    gap: 12px
    margin: 32px 0 12px
    font-size: 1.5rem

    span
      min-width: 0
      overflow-wrap: anywhere

  .empty
    margin-top: 24px
    padding: 40px 20px
    text-align: center
    color: var(--dc-text-muted)

  .no-results
    padding: 40px 0
    text-align: center
    font-size: 1.4rem
    opacity: .75
</style>
