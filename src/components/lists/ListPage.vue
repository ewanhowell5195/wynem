<script setup>
  import { ref, computed } from "vue"
  import { useRoute } from "vue-router"
  import EntryList from "./EntryList.vue"
  import RemoveModal from "./RemoveModal.vue"
  import BotText from "../settings/BotText.vue"
  import PageHeading from "../dashboard/PageHeading.vue"
  import Button from "../ui/Button.vue"
  import Card from "../ui/Card.vue"
  import IconButton from "../ui/IconButton.vue"
  import SearchBar from "../ui/SearchBar.vue"
  import { notFound } from "../../router.js"
  import { useList } from "../../lib/lists.js"

  const props = defineProps({ target: Object, page: String })

  const route = useRoute()
  const { details, load, remove } = useList(props.target.id, props.page)

  const parent = `/dashboard/${props.target.id}`
  const path = `${parent}/${props.page}`

  const failed = ref(false)
  const search = ref("")
  const removing = ref()
  const busy = ref(false)
  const removeFailed = ref(false)

  const query = computed(() => search.value.toLowerCase().trim())
  const found = computed(() => details.value.entries.filter(entry => [entry.name, entry.values.description].concat(entry.values.aliases).some(text => text?.toLowerCase().includes(query.value))))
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

  function askToRemove(name) {
    removing.value = name
    removeFailed.value = false
  }

  async function removeEntry() {
    busy.value = true
    removeFailed.value = false
    try {
      if (await remove(removing.value)) removing.value = null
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
    <PageHeading :title="details?.name" :back="parent" :back-name="target.name">
      <BotText v-if="details" class="about" :text="`${details.description}. ${details.help}`" />
      <template v-if="details" #actions>
        <Button v-if="can('import') && hasRoom" secondary icon="download" :to="`${path}/import`">Import</Button>
        <Button v-if="can('add') && hasRoom" icon="add" :to="`${path}/new`">New {{ details.item }}</Button>
      </template>
    </PageHeading>
    <template v-if="details">
      <div class="top">
        <SearchBar v-if="details.entries.length > 5" v-model="search" :placeholder="`Search ${details.item}s...`" />
        <div class="count">{{ details.entries.length }} of {{ details.limit }} {{ details.item }}s</div>
      </div>
      <Card v-if="!details.entries.length" class="empty">There are no {{ details.name.toLowerCase() }} yet</Card>
      <Card v-else-if="found.length">
        <EntryList v-slot="{ entry }" :entries="found" :types="details.types" :path="`${path}/edit`">
          <IconButton v-if="can('add') && hasRoom" icon="copy" :label="`Duplicate ${entry.name}`" :to="`${path}/duplicate/${encodeURIComponent(entry.name)}`" />
          <IconButton v-if="can('remove')" danger icon="bin" :label="`Remove ${entry.name}`" @click="askToRemove(entry.name)" />
        </EntryList>
      </Card>
      <Card v-else class="empty">No {{ details.item }}s matched your search</Card>
      <RemoveModal v-if="removing" :name="removing" :item="details.item" :busy="busy" :failed="removeFailed" @confirm="removeEntry" @close="removing = null" />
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
