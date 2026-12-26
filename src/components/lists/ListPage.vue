<script setup>
  import { ref, computed } from "vue"
  import { useRoute } from "vue-router"
  import EntryList from "./EntryList.vue"
  import ListActions from "./ListActions.vue"
  import RemoveModal from "./RemoveModal.vue"
  import BotText from "../settings/BotText.vue"
  import SettingCards from "../settings/SettingCards.vue"
  import UsedBy from "../settings/UsedBy.vue"
  import PageHeading from "../dashboard/PageHeading.vue"
  import Button from "../ui/Button.vue"
  import Card from "../ui/Card.vue"
  import IconButton from "../ui/IconButton.vue"
  import SearchBar from "../ui/SearchBar.vue"
  import Section from "../ui/Section.vue"
  import { notFound } from "../../router.js"
  import { makeCards } from "../../lib/cards.js"
  import { groupEntries, matchesSearch, useList } from "../../lib/lists.js"

  const props = defineProps({ target: Object, page: String, section: Object, back: String, backName: String })

  const route = useRoute()
  const { details, load, remove } = useList(props.target.id, props.page)

  const path = `/dashboard/${props.target.id}/${props.page}`

  const failed = ref(false)
  const search = ref("")
  const removing = ref()
  const busy = ref(false)
  const removeFailed = ref(false)

  const settings = computed(() => props.section?.systems.filter(system => !system.fields.some(field => field.input === "list")) ?? [])
  const cards = computed(() => settings.value.length ? makeCards({ name: props.section.name, systems: settings.value }) : [])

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
  }

  async function removeEntry() {
    busy.value = true
    removeFailed.value = false
    try {
      if (await remove(removing.value.name)) removing.value = null
    } catch (err) {
      console.error(err)
      if (err.status === 404) {
        removing.value = null
        await open()
      } else removeFailed.value = true
    } finally {
      busy.value = false
    }
  }

  open()
</script>

<template>
  <div class="list">
    <PageHeading :title="settings.length ? section.name : details?.name" :back="back" :back-name="backName">
      <BotText v-if="settings.length || details" class="about" :text="settings.length ? section.description : about" />
      <UsedBy v-if="details?.commands && !settings.length" :commands="details.commands" />
      <template v-if="details && !settings.length" #actions><ListActions :details="details" :path="path" /></template>
    </PageHeading>
    <div v-if="settings.length" class="settings"><SettingCards :target="target.id" :cards="cards" /></div>
    <template v-if="details">
      <div v-if="settings.length" class="list-heading">
        <div class="names">
          <h2>{{ details.name }}</h2>
          <BotText class="about" :text="about" />
          <UsedBy v-if="details.commands" :commands="details.commands" />
        </div>
        <div class="actions"><ListActions :details="details" :path="path" /></div>
      </div>
      <div class="top">
        <SearchBar v-if="details.entries.length > 5" v-model="search" :placeholder="`Search ${details.item}s...`" />
        <div class="count">{{ details.entries.length }} of {{ details.limit }} {{ details.item }}s</div>
      </div>
      <Card v-if="!details.entries.length" class="empty">There are no {{ details.item }}s yet</Card>
      <Card v-else-if="!found.length" class="empty">No {{ details.item }}s matched your search</Card>
      <div v-else class="groups">
        <Section v-for="group of groupEntries(found)" :key="group.name" :title="group.name">
          <EntryList v-slot="{ entry }" :entries="group.entries" :types="details.types" :path="`${path}/edit`">
            <IconButton v-if="can('add') && hasRoom" icon="copy" :label="`Duplicate ${entry.title}`" :to="`${path}/duplicate/${encodeURIComponent(entry.name)}`" />
            <IconButton v-if="can('remove')" danger icon="bin" :label="`Remove ${entry.title}`" @click="askToRemove(entry)" />
          </EntryList>
        </Section>
      </div>
      <RemoveModal v-if="removing" :name="removing.title" :item="details.item" :busy="busy" :failed="removeFailed" @confirm="removeEntry" @close="removing = null" />
    </template>
    <div v-else-if="failed" class="failed">
      <p>This page couldn't be loaded. Please try again later.</p>
      <Button @click="open">Try again</Button>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .about
    margin-top: 4px
    color: var(--dc-text-muted)

    :deep(code)
      background-color: var(--color-grey-light)

  .settings
    margin-bottom: 32px

  .list-heading
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: 12px 16px
    margin-bottom: 16px

  .names
    flex: 1 1 240px
    min-width: 0

  h2
    margin: 0
    font-size: 1.4rem

  .actions
    display: flex
    flex-wrap: wrap
    gap: 12px

  .groups
    display: flex
    flex-direction: column
    gap: 24px

  .top
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: 12px 24px
    margin-bottom: 16px

    .search
      flex: 1 1 280px
      margin: 0

  .count
    font-weight: 700
    color: var(--dc-text-muted)

  .empty
    padding: 40px 20px
    text-align: center
    color: var(--dc-text-muted)
</style>
