<script setup>
  import { ref, computed, nextTick, provide } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import FieldList from "./FieldList.vue"
  import TypePicker from "./TypePicker.vue"
  import PageHeading from "../dashboard/PageHeading.vue"
  import ButtonsPreview from "../previews/ButtonsPreview.vue"
  import EmbedPreview from "../previews/EmbedPreview.vue"
  import MessagePreview from "../previews/MessagePreview.vue"
  import SaveBar from "../settings/SaveBar.vue"
  import Button from "../ui/Button.vue"
  import Card from "../ui/Card.vue"
  import ConfirmModal from "../ui/ConfirmModal.vue"
  import { notFound, silentReplace } from "../../router.js"
  import { useList } from "../../lib/lists.js"
  import { copy, emptyValues, errorsWithin, errorsWithout, groupFields, same } from "../../lib/fields.js"
  import { uploadPicked } from "../../lib/images.js"
  import { useUnsavedGuard } from "../../lib/unsaved.js"
  import { findProblems, freeName, takenNames } from "../../lib/validate.js"

  const props = defineProps({ target: Object, page: String, action: String, name: String, command: String })

  const previews = { message: MessagePreview, embed: EmbedPreview, buttons: ButtonsPreview }

  const route = useRoute()
  const router = useRouter()
  const { details, load, loadFrom, create, update, remove } = useList(props.target.id, props.page)

  const path = `/dashboard/${props.target.id}/${props.page}`
  const editing = props.action === "edit"
  const choosing = props.action === "new" && !props.name
  const from = { duplicate: { source: props.target.id, name: props.name }, import: { source: props.name, name: props.command } }[props.action]

  const form = ref()
  const ready = ref(false)
  const loadFailed = ref(false)
  const entry = ref()
  const type = ref()
  const initial = ref()
  const state = ref()
  const errors = ref({})
  const saving = ref(false)
  const saveFailed = ref(false)
  const removing = ref(false)
  const leaving = ref(false)

  const changed = computed(() => !!state.value && !same(state.value, initial.value))
  const taken = computed(() => takenNames(details.value.fields, details.value.entries, entry.value?.name))
  const problems = computed(() => findProblems(details.value.fields, state.value.values, taken.value))
  const valueErrors = computed(() => Object.assign({}, problems.value, errorsWithin(errors.value, "values.")))
  const preview = computed(() => previews[type.value?.preview])
  const title = computed(() => {
    if (entry.value) return entry.value.name
    if (from) return `${props.action === "import" ? "Import" : "Duplicate"} ${from.name}`
    return details.value && `New ${type.value?.name.replace(/^[A-Z](?=[a-z])/, letter => letter.toLowerCase()) ?? details.value.item}`
  })
  const back = computed(() => {
    const list = details.value?.name ?? "Back"
    if (props.action === "duplicate") return { to: `${path}/edit/${encodeURIComponent(from.name)}`, name: from.name }
    if (props.action === "import") return { to: `${path}/import`, name: details.value ? `Import a ${details.value.item}` : "Back" }
    return choosing || editing ? { to: path, name: list } : { to: `${path}/new`, name: `New ${details.value?.item ?? ""}` }
  })
  const can = action => details.value.actions.includes(action)
  const hasRoom = computed(() => details.value.entries.length < details.value.limit)

  const blocked = useUnsavedGuard(computed(() => changed.value && !leaving.value))

  const editorState = ({ values, content }) => copy({ values, content })

  function duplicateValues(values) {
    const unique = details.value.fields.filter(field => field.unique)
    return Object.assign({}, values, Object.fromEntries(unique.map(field => [field.id, field.input === "textList" ? [] : freeName(values[field.id], field, taken.value)])))
  }

  function firstState(source) {
    if (entry.value) return editorState(entry.value)
    if (!source) return { values: emptyValues(details.value.fields), content: emptyValues(type.value.fields) }
    return editorState(props.action === "duplicate" ? { values: duplicateValues(source.values), content: source.content } : source)
  }

  async function open() {
    loadFailed.value = false
    try {
      const result = await (from ? loadFrom(from) : load(editing ? props.name : undefined))
      if (!result) return
      if (!editing && !can(props.action === "import" ? "import" : "add")) return notFound(route)
      if (editing) entry.value = result.entry
      type.value = details.value.types.find(type => type.id === (result.entry?.type ?? props.name))
      if (!type.value && !choosing) return notFound(route)
      if (type.value) initial.value = firstState(result.entry)
      reset()
      ready.value = true
    } catch (err) {
      if ([403, 404].includes(err.status)) return notFound(route)
      console.error(err)
      loadFailed.value = true
    }
  }

  function reset() {
    state.value = initial.value && copy(initial.value)
    errors.value = {}
    saveFailed.value = false
  }

  function leave() {
    leaving.value = true
    router.push(path)
  }

  function change(part, id, value) {
    state.value[part][id] = value
    errors.value = errorsWithout(errors.value, `${part}.${id}`)
  }

  provide("checkText", (field, text) => findProblems([field].concat(details.value.fields.filter(other => other.input === "text")), Object.assign({}, state.value.values, { [field.id]: [text] }), taken.value)[`${field.id}.0`])

  async function showErrors(found) {
    errors.value = found
    await nextTick()
    form.value.querySelector("[role=alert]").scrollIntoView({ block: "center", behavior: "smooth" })
  }

  function finishUpdate(saved, before) {
    entry.value = saved
    initial.value = editorState(saved)
    for (const part of ["values", "content"]) {
      for (const [id, value] of Object.entries(initial.value[part])) if (same(state.value[part][id], before[part][id])) state.value[part][id] = copy(value)
    }
    errors.value = {}
    if (saved.name !== route.params.name) silentReplace(`${path}/edit/${encodeURIComponent(saved.name)}`)
  }

  async function send(action) {
    if (saving.value) return
    saving.value = true
    saveFailed.value = false
    try {
      return await action()
    } catch (err) {
      console.error(err)
      if (editing && err.status === 404) return leave()
      saveFailed.value = true
    } finally {
      saving.value = false
    }
  }

  async function save() {
    if (Object.keys(problems.value).length) return showErrors(errors.value)
    const before = copy(state.value)
    const result = await send(async () => {
      if (editing && same(before.content, initial.value.content)) return update(entry.value.name, { values: before.values })
      const uploaded = await uploadPicked(type.value.fields, before.content)
      if (!uploaded || uploaded.errors) return uploaded
      const changes = { values: before.values, content: uploaded.content }
      return editing ? update(entry.value.name, changes) : create(type.value.id, changes, from)
    })
    if (!result) return
    if (result.errors) return showErrors(result.errors)
    if (editing) finishUpdate(result.entry, before)
    else leave()
  }

  async function removeEntry() {
    if (await send(() => remove(entry.value.name))) leave()
  }

  function askToRemove() {
    saveFailed.value = false
    removing.value = true
  }

  open()
</script>

<template>
  <div class="page" :class="{ wide: preview }">
    <PageHeading :title="title" :back="back.to" :back-name="back.name" />
    <template v-if="ready">
      <template v-if="choosing">
        <p>What type of {{ details.item }} would you like to create?</p>
        <TypePicker :types="details.types" :path="`${path}/new`" />
      </template>
      <div v-else class="columns">
        <form id="entry-form" ref="form" :inert="editing && !can('edit')" @submit.prevent="save">
          <section>
            <h2>Details</h2>
            <Card class="group"><FieldList :fields="details.fields" :values="state.values" :errors="valueErrors" @change="(id, value) => change('values', id, value)" /></Card>
          </section>
          <section v-for="group of groupFields(type.fields)" :key="group.name">
            <h2>{{ group.name ?? type.name }}</h2>
            <Card class="group"><FieldList :fields="group.fields" :values="state.content" :errors="errorsWithin(errors, 'content.')" :hide-label="group.name ?? (group.fields.length === 1 ? type.name : null)" @change="(id, value) => change('content', id, value)" /></Card>
          </section>
        </form>
        <aside v-if="preview">
          <h2>Preview</h2>
          <Card class="preview"><component :is="preview" :values="state.content" :fields="type.fields" /></Card>
        </aside>
        <Card v-if="editing" class="actions">
          <div v-if="can('add') && hasRoom">
            <span>Duplicate this {{ details.item }}</span>
            <Button secondary :to="`${path}/duplicate/${encodeURIComponent(entry.name)}`">Duplicate</Button>
          </div>
          <div v-if="can('remove')">
            <span>Remove this {{ details.item }}</span>
            <Button danger @click="askToRemove">Remove</Button>
          </div>
        </Card>
      </div>
      <ConfirmModal v-if="removing" :title="`Remove ${entry.name}?`" confirm="Remove" :busy="saving" :failed="saveFailed" @confirm="removeEntry" @close="removing = false">
        This {{ details.item }} will be gone for good. This can't be undone.
      </ConfirmModal>
      <Teleport to="body">
        <SaveBar v-if="editing && (changed || saveFailed && !removing)" form="entry-form" :saving="saving" :failed="saveFailed && !removing" :blocked="blocked" @reset="reset" />
        <SaveBar v-else-if="!editing && !choosing" form="entry-form" :text="`This ${details.item} hasn't been created yet`" reset="Cancel" submit="Create" :saving="saving" :failed="saveFailed" :blocked="blocked" @reset="leave" />
      </Teleport>
    </template>
    <div v-else-if="loadFailed" class="failed">
      <p>This page couldn't be loaded. Please try again later.</p>
      <Button @click="open">Try again</Button>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .page
    max-width: 800px
    margin: 0 auto
    padding-bottom: 80px

    &.wide
      max-width: none

  h2
    font-size: 1.8rem
    margin: 32px 0 12px
    text-shadow: -3px 3px 1px var(--color-text-shadow)

  .wide .columns
    display: grid
    grid-template-columns: minmax(0, 1fr) minmax(0, 460px)
    align-items: start
    gap: 0 32px

  .wide form, .wide .actions
    grid-column: 1

  aside
    grid-column: 2
    grid-row: 1 / span 2
    position: sticky
    top: calc(var(--header-height) + 8px)
    max-height: calc(100vh - var(--header-height) - 110px)
    overflow: hidden auto

  .group, .preview
    padding: 20px

  .actions
    margin-top: 32px

    > div
      display: flex
      align-items: center
      justify-content: space-between
      gap: 12px
      padding: 20px

      & + div
        border-top: 1px solid var(--color-grey-lighter)

    .button
      min-width: 100px

  @media only screen and (max-width: 1100px)
    .page.wide
      max-width: 800px

    .wide .columns
      grid-template-columns: minmax(0, 1fr)

    aside
      grid-column: 1
      grid-row: auto
      position: static
      max-height: none
</style>
