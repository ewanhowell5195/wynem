<script setup>
  import { ref, computed, watch } from "vue"
  import { useRoute } from "vue-router"
  import MemberAvatar from "./MemberAvatar.vue"
  import MemberRow from "./MemberRow.vue"
  import PageHeading from "../dashboard/PageHeading.vue"
  import BotText from "../settings/BotText.vue"
  import Button from "../ui/Button.vue"
  import ConfirmModal from "../ui/ConfirmModal.vue"
  import IconButton from "../ui/IconButton.vue"
  import LongTextInput from "../ui/LongTextInput.vue"
  import Modal from "../ui/Modal.vue"
  import ModalButtons from "../ui/ModalButtons.vue"
  import Panel from "../ui/Panel.vue"
  import SearchBar from "../ui/SearchBar.vue"
  import { useTool } from "../../lib/tool.js"

  const SEARCH_DELAY = 300
  const TYPES = { note: "Note", warn: "Warning", timeout: "Timeout" }

  const props = defineProps({ target: Object, page: Object, back: String, backName: String })

  const route = useRoute()
  const { details, loadFailed, open, view: request, act } = useTool(props.target, props.page.tool)

  const path = `/dashboard/${props.target.id}/${props.page.id}`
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
  const nameOf = record => TYPES[record.type].toLowerCase()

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
    noting.value = what === "note"
    removing.value = what === "note" ? null : what
    note.value = ""
    actionError.value = null
    actionFailed.value = false
  }

  function close() {
    noting.value = false
    removing.value = null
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
  <div class="records">
    <PageHeading :title="page.name" :back="userId ? path : back" :back-name="userId ? 'all records' : backName">
      <BotText class="about" :text="page.description" />
      <template v-if="details && view" #actions>
        <Button v-if="details.canAddNote && view.member.canNote" icon="add" @click="ask('note')">Add note</Button>
        <Button v-if="view.records.length > 1" danger @click="ask('all')">Delete all</Button>
      </template>
    </PageHeading>
    <div v-if="loadFailed || failed" class="failed">
      <p>This page couldn't be loaded. Please try again later.</p>
      <Button @click="retry">Try again</Button>
    </div>
    <template v-else-if="details && view">
      <Panel class="profile">
        <MemberAvatar large :member="view.member" />
        <div class="who">
          <div class="name">{{ view.member.name }}</div>
          <div class="username">{{ view.member.username ? `@${view.member.username}` : view.member.id }}</div>
          <div v-if="!view.member.inServer" class="away">Not in this server</div>
        </div>
        <dl class="totals">
          <div v-for="[label, count] of totals" :key="label">
            <dt>{{ label }}</dt>
            <dd>{{ count }}</dd>
          </div>
        </dl>
      </Panel>
      <div v-if="!view.records.length" class="empty">{{ view.member.name }} has no records</div>
      <Panel v-else class="list">
        <div v-for="record of view.records" :key="record.id" class="record">
          <div class="entry">
            <div class="top">
              <span class="type" :class="record.type">{{ TYPES[record.type] }}</span>
              <span class="when">{{ formatDate(record.time) }} by {{ record.moderator }}{{ record.duration ? `, for ${record.duration}` : "" }}</span>
            </div>
            <div class="reason" :class="{ none: !record.reason }">{{ record.reason ?? "No reason provided" }}</div>
          </div>
          <IconButton danger icon="bin" :label="`Delete this ${nameOf(record)}`" @click="ask(record)" />
        </div>
      </Panel>
    </template>
    <div v-else-if="problem" class="empty">{{ problem }}</div>
    <template v-else-if="details && !userId">
      <SearchBar v-model="search" class="find" placeholder="Search for a member by name or ID..." />
      <template v-if="query">
        <div v-if="searchFailed" class="empty">The search didn't work. Please try again.</div>
        <div v-else-if="!results" class="empty">Searching…</div>
        <div v-else-if="!results.length" class="empty">No members matched your search</div>
        <Panel v-else class="list">
          <MemberRow v-for="member of results" :key="member.id" :member="member" :to="linkTo(member)" :summary="member.records ? plural(member.records, 'record') : 'No records'" />
        </Panel>
      </template>
      <template v-else-if="listed">
        <div v-if="!members.length && next == null" class="empty">No members have any records yet</div>
        <Panel v-if="members.length" class="list">
          <MemberRow v-for="member of members" :key="member.id" :member="member" :to="linkTo(member)" :summary="countsOf(member)" :date="formatDate(member.latest)" />
        </Panel>
        <div v-if="next != null" class="more"><Button secondary :disabled="loading" @click="loadMembers">Load more</Button></div>
      </template>
    </template>
    <Modal v-if="noting" :title="`Add a note for ${view.member.name}`" @close="close">
      <form @submit.prevent="change('note', { note })">
        <LongTextInput v-model="note" :maxlength="details.noteLength" :invalid="!!actionError" placeholder="Members cannot see their notes" />
        <p v-if="actionError || actionFailed" class="problem" role="alert">{{ actionError ?? "Something went wrong. Please try again." }}</p>
        <ModalButtons>
          <Button secondary :disabled="busy" @click="close">Cancel</Button>
          <Button submit :disabled="busy || !note.trim()">Add note</Button>
        </ModalButtons>
      </form>
    </Modal>
    <ConfirmModal v-if="removing" :title="removing === 'all' ? `Delete all of ${view.member.name}'s records?` : `Delete this ${nameOf(removing)}?`" confirm="Delete" :busy="busy" :failed="actionFailed || !!actionError" @confirm="remove" @close="close">
      {{ removing === "all" ? `All ${view.records.length} records` : `This ${nameOf(removing)}` }} will be gone for good. This can't be undone.
    </ConfirmModal>
  </div>
</template>

<style lang="stylus" scoped>
  .records
    flex: 1
    display: flex
    flex-direction: column

  .about
    margin-top: 4px
    color: var(--dc-text-muted)

  .records .find
    margin: 0 0 24px

  .list
    overflow: hidden
    margin-bottom: 24px

  .empty
    padding: 40px 20px
    text-align: center
    color: var(--dc-text-muted)

  .more
    display: flex
    justify-content: center
    margin-bottom: 24px

  .profile
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: 16px 20px
    margin-bottom: 24px
    padding: 20px

  .who
    flex: 1 1 200px
    min-width: 0

  .name
    font-size: 1.4rem
    font-weight: 700
    overflow-wrap: anywhere

  .username, .away
    color: var(--dc-text-muted)

  .totals
    display: flex
    gap: 28px
    margin: 0

    dt
      font-size: .9rem
      color: var(--dc-text-faint)

    dd
      margin: 0
      font-size: 1.4rem
      font-weight: 700

  .record
    display: flex
    align-items: center
    gap: 12px
    padding: 14px 20px

    & + .record
      border-top: 1px solid var(--color-grey-lighter)

  .entry
    flex: 1
    min-width: 0

  .top
    display: flex
    align-items: center
    gap: 12px

  .type
    flex-shrink: 0
    padding: 2px 10px
    border-radius: 6px
    background-color: var(--dc-secondary)
    font-size: .9rem
    font-weight: 700

    &.warn
      background-color: var(--dc-warn-bg)
      color: var(--dc-warn)

    &.timeout
      background-color: rgba(210, 45, 57, .16)
      color: var(--dc-required)

  .when
    flex: 1
    min-width: 0
    color: var(--dc-text-muted)

  .reason
    margin-top: 6px
    white-space: pre-wrap
    overflow-wrap: anywhere

    &.none
      color: var(--color-secondary)

  .problem
    margin: 12px 0 0
    color: var(--dc-required)
</style>
