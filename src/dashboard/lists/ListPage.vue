<script setup>
  import { ref, computed } from "vue"
  import { useRoute } from "vue-router"
  import Empty from "../../kit/Empty.vue"
  import Failed from "../../kit/Failed.vue"
  import IconButton from "../../kit/IconButton.vue"
  import Loading from "../../kit/Loading.vue"
  import Panel from "../../kit/Panel.vue"
  import TextInput from "../../kit/TextInput.vue"
  import { makeGroups } from "../../lib/groups.js"
  import { groupEntries, matchesSearch, useList } from "../../lib/lists.js"
  import { notFound } from "../../router.js"
  import BotText from "../BotText.vue"
  import PageHeading from "../PageHeading.vue"
  import { pathTo } from "../paths.js"
  import SettingList from "../settings/SettingList.vue"
  import UsedBy from "../UsedBy.vue"
  import EntryList from "./EntryList.vue"
  import ListActions from "./ListActions.vue"
  import RemoveModal from "./RemoveModal.vue"

  const props = defineProps({ target: Object, page: String, section: Object, back: String, backName: String })

  const route = useRoute()
  const { details, load, remove } = useList(props.target.id, props.page)

  const path = pathTo(props.target.id, props.page)

  const failed = ref(false)
  const search = ref("")
  const asking = ref(false)
  const removing = ref()
  const busy = ref(false)
  const removeFailed = ref(false)

  const settings = computed(() => props.section?.systems.filter(system => !system.fields.some(field => field.input === "list")) ?? [])
  const groups = computed(() => settings.value.length ? makeGroups({ name: props.section.name, systems: settings.value }) : [])

  const query = computed(() => search.value.toLowerCase().trim())
  const found = computed(() => details.value.entries.filter(entry => matchesSearch(entry, query.value)))
  const about = computed(() => details.value.help ? `${details.value.description}. ${details.value.help}` : details.value.description)
  const can = action => details.value.actions.includes(action)
  const hasRoom = computed(() => details.value.entries.length < details.value.limit)

  async function open() {
    failed.value = false
    try {
      await load()
    } catch (err) {
      if (err.status === 404) return notFound(route)
      console.error(err)
      failed.value = !details.value
    }
  }

  function askToRemove(entry) {
    removing.value = entry
    removeFailed.value = false
    asking.value = true
  }

  async function removeEntry() {
    busy.value = true
    removeFailed.value = false
    try {
      if (await remove(removing.value.name)) asking.value = false
    } catch (err) {
      console.error(err)
      if (err.status === 404) {
        asking.value = false
        await open()
      } else removeFailed.value = true
    } finally {
      busy.value = false
    }
  }

  open()
</script>

<template>
  <PageHeading :title="settings.length ? section.name : details?.name" :back="back" :back-name="backName">
    <BotText v-if="settings.length || details" :text="settings.length ? section.description : about" />
    <UsedBy v-if="details?.commands && !settings.length" :commands="details.commands" />
    <template v-if="details && !settings.length" #actions><ListActions :details="details" :path="path" /></template>
  </PageHeading>
  <SettingList v-if="settings.length" :target="target.id" :groups="groups" />
  <div v-if="details" class="list">
    <div v-if="settings.length" class="list-heading">
      <div class="names">
        <h2 class="ui-heading">{{ details.name }}</h2>
        <BotText :text="about" />
        <UsedBy v-if="details.commands" :commands="details.commands" />
      </div>
      <div class="actions"><ListActions :details="details" :path="path" /></div>
    </div>
    <div class="top">
      <div v-if="details.entries.length > 5" class="search"><TextInput v-model="search" icon="search" clearable :placeholder="`Search ${details.item}s`" :aria-label="`Search ${details.item}s`" /></div>
      <span class="count">{{ details.entries.length }} of {{ details.limit }} {{ details.item }}s</span>
    </div>
    <Empty v-if="!details.entries.length">There are no {{ details.item }}s yet</Empty>
    <Empty v-else-if="!found.length">No {{ details.item }}s matched your search</Empty>
    <Panel v-else>
      <EntryList v-slot="{ entry }" :groups="groupEntries(found)" :columns="details.columns" :types="details.types" :path="`${path}/edit`">
        <IconButton v-if="can('add') && hasRoom" small icon="copy" :label="`Duplicate ${entry.title}`" :to="`${path}/duplicate/${encodeURIComponent(entry.name)}`" />
        <IconButton v-if="can('remove')" small danger icon="bin" :label="`Remove ${entry.title}`" @click="askToRemove(entry)" />
      </EntryList>
    </Panel>
    <RemoveModal v-model="asking" :name="removing?.title" :item="details.item" :busy="busy" :failed="removeFailed" @confirm="removeEntry" />
  </div>
  <Failed v-else-if="failed" @retry="open">This page could not be loaded. Please try again later.</Failed>
  <Loading v-else />
</template>

<style lang="stylus" scoped>
  .list-heading
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: var(--ui-space-3) var(--ui-space-4)
    margin-bottom: var(--ui-space-4)

  .names
    flex: 1 1 240px
    min-width: 0

  h2
    margin: 0

  .actions
    display: flex
    flex-wrap: wrap
    gap: var(--ui-space-2)

  .top
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: var(--ui-space-3) var(--ui-space-5)
    margin-bottom: var(--ui-space-3)

  .search
    flex: 1 1 240px

  .count
    color: var(--ui-text-muted)
    font: var(--ui-type-small)
</style>
