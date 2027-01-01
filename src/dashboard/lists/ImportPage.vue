<script setup>
  import { ref, computed, watch } from "vue"
  import { useRoute } from "vue-router"
  import Collapsible from "../../kit/Collapsible.vue"
  import Empty from "../../kit/Empty.vue"
  import Failed from "../../kit/Failed.vue"
  import Loading from "../../kit/Loading.vue"
  import TextInput from "../../kit/TextInput.vue"
  import { account } from "../../lib/account.js"
  import { matchesSearch, useList } from "../../lib/lists.js"
  import { notFound } from "../../router.js"
  import BotText from "../BotText.vue"
  import PageHeading from "../PageHeading.vue"
  import { pathTo } from "../paths.js"
  import ServerIcon from "../ServerIcon.vue"
  import EntryList from "./EntryList.vue"

  const SEARCH_DELAY = 300
  const USER_ID = /^\d{17,20}$/

  const props = defineProps({ target: Object, page: String })

  const route = useRoute()
  const { details, loadSources, loadUser } = useList(props.target.id, props.page)

  const path = pathTo(props.target.id, props.page)

  const sources = ref()
  const failed = ref(false)
  const search = ref("")
  const person = ref()
  const personFailed = ref(false)

  const query = computed(() => search.value.toLowerCase().trim())

  const isSource = ({ id, name }) => name.toLowerCase().includes(query.value) || query.value === (id === "personal" ? account.value.user.id : id)

  const own = computed(() => {
    const { name, actions, entries } = details.value
    return { id: props.target.id, name: props.target.id === "personal" ? name : props.target.name, icon: props.target.icon, entries: actions.includes("add") ? entries : [], own: true }
  })
  const groups = computed(() => [own.value].concat(sources.value).filter(source => source.entries.length))
  const matches = computed(() => groups.value.map(source => Object.assign({}, source, { entries: isSource(source) ? source.entries : source.entries.filter(entry => matchesSearch(entry, query.value)) })).filter(source => source.entries.length))
  const lookingUp = computed(() => !matches.value.length && USER_ID.test(query.value))
  const found = computed(() => lookingUp.value ? [person.value].filter(source => source?.entries.length) : matches.value)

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

  async function findPerson(id) {
    personFailed.value = false
    try {
      const result = await loadUser(id)
      if (result && query.value === id) person.value = Object.assign({ entries: [] }, result.source, { person: true })
    } catch (err) {
      console.error(err)
      if (query.value === id) personFailed.value = true
    }
  }

  let timer

  watch(query, id => {
    clearTimeout(timer)
    person.value = undefined
    personFailed.value = false
    if (lookingUp.value) timer = setTimeout(() => findPerson(id), SEARCH_DELAY)
  })

  open()
</script>

<template>
  <PageHeading :title="details && `Import a ${details.item}`" :back="path" :back-name="details?.name">
    <BotText v-if="details" :text="`Copy a ${details.item} from your own, or from another server that you and Wynem are both in. Choosing one that is already here duplicates it. You can also enter someone's user ID to copy one of their personal ${details.item}s.`" />
  </PageHeading>
  <template v-if="sources">
    <div class="search"><TextInput v-model="search" icon="search" clearable :placeholder="`Search ${details.item}s and servers, or enter a user ID`" :aria-label="`Search ${details.item}s and servers, or enter a user ID`" /></div>
    <div v-if="found.length" class="sources">
      <Collapsible v-for="source in found" :key="source.id" :title="source.name" :detail="`${source.entries.length} ${details.item}${source.entries.length === 1 ? '' : 's'}`" :expanded="!!query || groups.length === 1">
        <template #icon><ServerIcon :server="source" small :round="source.person" /></template>
        <EntryList :groups="[{ entries: source.entries }]" :columns="details.columns" :types="details.types" :path="source.own ? `${path}/duplicate` : `${path}/import/${source.id}`" :icon="source.own ? 'copy' : undefined" />
      </Collapsible>
    </div>
    <template v-else-if="lookingUp">
      <Failed v-if="personFailed" @retry="findPerson(query)">That user could not be loaded. Please try again.</Failed>
      <Empty v-else-if="person">{{ person.id ? `${person.name} does not have any personal ${details.item}s` : "No user was found with that ID" }}</Empty>
      <Loading v-else />
    </template>
    <Empty v-else>{{ query ? "Nothing matched your search" : "There is nothing in your servers to import yet" }}</Empty>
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
