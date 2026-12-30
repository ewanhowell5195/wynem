<script setup>
  import { ref, computed, watch } from "vue"
  import { useRoute } from "vue-router"
  import Avatar from "../../kit/Avatar.vue"
  import Badge from "../../kit/Badge.vue"
  import Button from "../../kit/Button.vue"
  import ConfirmModal from "../../kit/ConfirmModal.vue"
  import Empty from "../../kit/Empty.vue"
  import Failed from "../../kit/Failed.vue"
  import IconButton from "../../kit/IconButton.vue"
  import Loading from "../../kit/Loading.vue"
  import Modal from "../../kit/Modal.vue"
  import Notice from "../../kit/Notice.vue"
  import Panel from "../../kit/Panel.vue"
  import TextArea from "../../kit/TextArea.vue"
  import TextInput from "../../kit/TextInput.vue"
  import { useTool } from "../../lib/tool.js"
  import BotText from "../BotText.vue"
  import PageHeading from "../PageHeading.vue"
  import { pathTo } from "../paths.js"
  import MemberRow from "./MemberRow.vue"

  const SEARCH_DELAY = 300
  const TYPES = { note: { name: "Note" }, warn: { name: "Warning", badge: "warning" }, timeout: { name: "Timeout", badge: "danger" } }

  const props = defineProps({ target: Object, page: Object, back: String, backName: String })

  const route = useRoute()
  const { details, loadFailed, open, view: request, act } = useTool(props.target, props.page.tool)

  const path = pathTo(props.target.id, props.page.id)
  const userId = typeof route.query.member === "string" ? route.query.member : null
  const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" })

  const members = ref([])
  const next = ref(0)
  const listed = ref(false)
  const loading = ref(false)
  const failed = ref(false)

  const search = ref("")
  const results = ref()
  const searchFailed = ref(false)

  const view = ref()
  const problem = ref()

  const noting = ref(false)
  const note = ref("")
  const asking = ref(false)
  const removing = ref()
  const busy = ref(false)
  const actionError = ref()
  const actionFailed = ref(false)

  const query = computed(() => search.value.trim())
  const totals = computed(() => [["Notes", view.value.member.notes], ["Warnings", view.value.member.warnings], ["Timeouts", view.value.member.timeouts]])

  const formatDate = time => dateFormat.format(time * 1000)
  const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`
  const countsOf = member => [[member.notes, "note"], [member.warnings, "warning"], [member.timeouts, "timeout"]].filter(([count]) => count).map(([count, word]) => plural(count, word)).join(", ")
  const linkTo = member => `${path}?member=${member.id}`
  const nameOf = record => TYPES[record.type].name.toLowerCase()

  async function load(name, params, show) {
    loading.value = true
    failed.value = false
    try {
      const result = await request(name, params)
      if (result) show(result)
    } catch (err) {
      console.error(err)
      failed.value = true
    } finally {
      loading.value = false
    }
  }

  function showMembers(result) {
    members.value = members.value.concat(result.members)
    next.value = result.next
    listed.value = true
  }

  function showMember(result) {
    if (result.error) problem.value = result.error
    else view.value = result
  }

  const loadMembers = () => load("list", { offset: next.value }, showMembers)
  const loadMember = () => load("member", { user: userId }, showMember)

  function retry() {
    if (!details.value) open()
    if (userId) loadMember()
    else loadMembers()
  }

  async function find(text) {
    searchFailed.value = false
    try {
      const result = await request("search", { query: text })
      if (result && query.value === text) results.value = result.members
    } catch (err) {
      console.error(err)
      if (query.value === text) searchFailed.value = true
    }
  }

  let timer

  watch(query, text => {
    clearTimeout(timer)
    results.value = undefined
    searchFailed.value = false
    if (text) timer = setTimeout(() => find(text), SEARCH_DELAY)
  })

  function ask(what) {
    if (what !== "note") removing.value = what
    note.value = ""
    actionError.value = null
    actionFailed.value = false
    noting.value = what === "note"
    asking.value = what !== "note"
  }

  function close() {
    noting.value = false
    asking.value = false
  }

  async function change(action, body) {
    busy.value = true
    actionError.value = null
    actionFailed.value = false
    try {
      const result = await act(action, Object.assign({ user: userId }, body))
      if (!result) return
      actionError.value = result.error
      if (result.error) return
      view.value = result
      close()
    } catch (err) {
      console.error(err)
      actionFailed.value = true
    } finally {
      busy.value = false
    }
  }

  const remove = () => removing.value === "all" ? change("removeAll") : change("remove", { record: removing.value.id })

  scrollTo(0, 0)

  if (userId) loadMember()
  else loadMembers()
</script>

<template>
  <PageHeading :title="page.name" :back="userId ? path : back" :back-name="userId ? 'All records' : backName">
    <BotText :text="page.description" />
    <template v-if="details && view" #actions>
      <Button v-if="details.canAddNote && view.member.canNote" icon="add" @click="ask('note')">Add note</Button>
      <Button v-if="view.records.length > 1" danger @click="ask('all')">Delete all</Button>
    </template>
  </PageHeading>
  <Failed v-if="loadFailed || failed" @retry="retry">This page could not be loaded. Please try again later.</Failed>
  <template v-else-if="details && view">
    <Panel padded class="profile">
      <Avatar :src="view.member.avatar" :size="72" />
      <div class="who">
        <h2 class="ui-heading">{{ view.member.name }}</h2>
        <div>{{ view.member.username ? `@${view.member.username}` : view.member.id }}</div>
        <div v-if="!view.member.inServer">Not in this server</div>
      </div>
      <dl>
        <div v-for="[label, count] in totals" :key="label">
          <dt>{{ label }}</dt>
          <dd>{{ count }}</dd>
        </div>
      </dl>
    </Panel>
    <Empty v-if="!view.records.length">{{ view.member.name }} has no records</Empty>
    <Panel v-else>
      <div v-for="record in view.records" :key="record.id" class="record">
        <div class="entry">
          <div class="top">
            <Badge :type="TYPES[record.type].badge">{{ TYPES[record.type].name }}</Badge>
            <span class="when">{{ formatDate(record.time) }} by {{ record.moderator }}{{ record.duration ? `, for ${record.duration}` : "" }}</span>
          </div>
          <div class="reason" :class="{ none: !record.reason }">{{ record.reason ?? "No reason provided" }}</div>
        </div>
        <IconButton small danger icon="bin" :label="`Delete this ${nameOf(record)}`" @click="ask(record)" />
      </div>
    </Panel>
  </template>
  <Empty v-else-if="problem">{{ problem }}</Empty>
  <template v-else-if="details && !userId">
    <div class="search"><TextInput v-model="search" icon="search" clearable placeholder="Search for a member by name or ID" aria-label="Search for a member by name or ID" /></div>
    <template v-if="query">
      <Empty v-if="searchFailed">The search did not work. Please try again.</Empty>
      <Loading v-else-if="!results" />
      <Empty v-else-if="!results.length">No members matched your search</Empty>
      <Panel v-else><MemberRow v-for="member in results" :key="member.id" :member="member" :to="linkTo(member)" :summary="member.records ? plural(member.records, 'record') : 'No records'" /></Panel>
    </template>
    <template v-else-if="listed">
      <Empty v-if="!members.length && next == null">No members have any records yet</Empty>
      <Panel v-if="members.length"><MemberRow v-for="member in members" :key="member.id" :member="member" :to="linkTo(member)" :summary="countsOf(member)" :date="formatDate(member.latest)" /></Panel>
      <div v-if="next != null" class="more"><Button secondary :loading="loading" @click="loadMembers">Load more</Button></div>
    </template>
    <Loading v-else />
  </template>
  <Loading v-else />
  <Modal v-model="noting" wide :title="`Add a note for ${view?.member.name}`">
    <form id="note-form" @submit.prevent="change('note', { note })">
      <TextArea v-model="note" autofocus :maxlength="details.noteLength" :invalid="!!actionError" placeholder="Members cannot see their notes" aria-label="Note" />
      <Notice v-if="actionError || actionFailed" type="danger" role="alert">{{ actionError ?? "Something went wrong. Please try again." }}</Notice>
    </form>
    <template #actions>
      <Button secondary :disabled="busy" @click="close">Cancel</Button>
      <Button submit form="note-form" :loading="busy" :disabled="!note.trim()">Add note</Button>
    </template>
  </Modal>
  <ConfirmModal v-if="removing" v-model="asking" :title="removing === 'all' ? `Delete all of ${view.member.name}'s records?` : `Delete this ${nameOf(removing)}?`" confirm="Delete" :busy="busy" :failed="actionFailed || !!actionError" @confirm="remove">{{ removing === "all" ? `All ${view.records.length} records` : `This ${nameOf(removing)}` }} will be gone for good. This cannot be undone.</ConfirmModal>
</template>

<style lang="stylus" scoped>
  .search
    margin-bottom: var(--ui-space-4)

  .more
    display: flex
    justify-content: center
    margin-top: var(--ui-space-4)

  .profile
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: var(--ui-space-4) var(--ui-space-5)
    margin-bottom: var(--ui-space-5)

  .who
    flex: 1 1 200px
    min-width: 0
    color: var(--ui-text-muted)
    font: var(--ui-type-small)

  h2
    margin: 0
    color: var(--ui-text)
    overflow-wrap: anywhere

  dl
    display: flex
    gap: var(--ui-space-6)
    margin: 0

  dt
    color: var(--ui-text-faint)
    font: var(--ui-type-small)

  dd
    margin: 0
    font: var(--ui-type-heading)

  .record
    display: flex
    align-items: center
    gap: var(--ui-space-3)
    padding: var(--ui-space-4) var(--ui-space-5)

    & + .record
      border-top: 1px solid var(--ui-line)

  .entry
    flex: 1
    min-width: 0

  .top
    display: flex
    align-items: center
    gap: var(--ui-space-3)

  .when
    flex: 1
    min-width: 0
    color: var(--ui-text-muted)
    font: var(--ui-type-small)

  .reason
    margin-top: var(--ui-space-2)
    font: var(--ui-type-body)
    white-space: pre-wrap
    overflow-wrap: anywhere

    &.none
      color: var(--ui-text-faint)

  form
    padding-top: var(--ui-space-2)
    color: var(--ui-text)

    .notice
      margin-top: var(--ui-space-3)
</style>
