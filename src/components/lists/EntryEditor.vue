<script setup>
  import { ref, computed, nextTick, provide } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import FieldList from "./FieldList.vue"
  import RemoveModal from "./RemoveModal.vue"
  import TypePicker from "./TypePicker.vue"
  import Icon from "../Icon.js"
  import PageHeading from "../dashboard/PageHeading.vue"
  import EmbedBuilder from "../embed/EmbedBuilder.vue"
  import ButtonsPreview from "../previews/ButtonsPreview.vue"
  import EmbedPreview from "../previews/EmbedPreview.vue"
  import MessagePreview from "../previews/MessagePreview.vue"
  import SaveBar from "../settings/SaveBar.vue"
  import Button from "../ui/Button.vue"
  import Section from "../ui/Section.vue"
  import { notFound, silentReplace } from "../../router.js"
  import { useList } from "../../lib/lists.js"
  import { copy, emptyValues, errorsWithin, errorsWithout, groupFields, same } from "../../lib/fields.js"
  import { uploadPicked } from "../../lib/images.js"
  import { useUnsavedGuard } from "../../lib/unsaved.js"
  import { findListProblem, findProblems, freeName, takenNames } from "../../lib/validate.js"

  const props = defineProps({ target: Object, page: String, action: String, name: String, command: String })

  const previews = { message: MessagePreview, embed: EmbedPreview, buttons: ButtonsPreview }
  const builders = { embed: EmbedBuilder }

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
  const source = ref()
  const type = ref()
  const initial = ref()
  const state = ref()
  const errors = ref({})
  const saving = ref(false)
  const saveFailed = ref(false)
  const removing = ref(false)
  const leaving = ref(false)

  const changed = computed(() => !!state.value && !same(state.value, initial.value))
  const problems = computed(() => findProblems(details.value, state.value.values, entry.value?.name))
  const valueErrors = computed(() => Object.assign({}, problems.value, errorsWithin(errors.value, "values.")))
  const preview = computed(() => previews[type.value?.preview])
  const builder = computed(() => builders[type.value?.preview])
  const listed = computed(() => props.action !== "import" && details.value?.entries.find(entry => entry.name === props.name))
  const shown = computed(() => entry.value ?? source.value ?? listed.value)
  const shownType = computed(() => type.value ?? details.value?.types.find(type => type.id === shown.value?.type))
  const title = computed(() => {
    if (editing) return shown.value?.title
    if (from) return shown.value && `${props.action === "import" ? "Import" : "Duplicate"} ${shown.value.title}`
    return details.value && `New ${details.value.item}`
  })
  const back = computed(() => {
    const list = details.value?.name
    if (props.action === "duplicate") return { to: `${path}/edit/${encodeURIComponent(from.name)}`, name: shown.value?.title }
    if (props.action === "import") return { to: `${path}/import`, name: "importing" }
    return choosing || editing || details.value?.types.length === 1 ? { to: path, name: list } : { to: `${path}/new`, name: "the types" }
  })
  const can = action => details.value.actions.includes(action)
  const hasRoom = computed(() => details.value.entries.length < details.value.limit)

  const blocked = useUnsavedGuard(computed(() => changed.value && !leaving.value))

  const editorState = ({ values, content }) => copy({ values, content })

  function duplicateValues(values) {
    const unique = details.value.fields.filter(field => field.unique)
    return Object.assign({}, values, Object.fromEntries(unique.map(field => [field.id, field.input === "textList" ? [] : freeName(values[field.id], field, takenNames(field, details.value, values))])))
  }

  function firstState() {
    if (entry.value) return editorState(entry.value)
    if (!source.value) return { values: emptyValues(details.value.fields), content: emptyValues(type.value.fields) }
    return editorState(props.action === "duplicate" ? { values: duplicateValues(source.value.values), content: source.value.content } : source.value)
  }

  async function open() {
    loadFailed.value = false
    try {
      const result = await (from ? loadFrom(from) : load(editing ? props.name : undefined))
      if (!result) return
      if (!editing && !can(props.action === "import" ? "import" : "add")) return notFound(route)
      if (editing) entry.value = result.entry
      else source.value = result.entry
      type.value = details.value.types.find(type => type.id === (result.entry?.type ?? props.name))
      if (!type.value && !choosing) return notFound(route)
      if (type.value) initial.value = firstState()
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

  provide("checkText", (field, text) => findListProblem(text, field, details.value, state.value.values, entry.value?.name))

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
  <div class="editor-page">
    <PageHeading :title="title" :back="back.to" :back-name="back.name">
      <div v-if="shownType && details.types.length > 1" class="type-name"><Icon :name="shownType.icon" />{{ shownType.name }}</div>
      <p v-else-if="ready && choosing">What type of {{ details.item }} would you like to create?</p>
      <template v-if="editing && shown" #actions>
        <Button v-if="can('add') && hasRoom" secondary icon="copy" :to="`${path}/duplicate/${encodeURIComponent(shown.name)}`">Duplicate</Button>
        <Button v-if="can('remove')" danger icon="bin" @click="askToRemove">Remove</Button>
      </template>
    </PageHeading>
    <template v-if="ready">
      <TypePicker v-if="choosing" :types="details.types" :path="`${path}/new`" />
      <div v-else class="columns" :class="{ previewed: preview }">
        <form id="entry-form" ref="form" :inert="editing && !can('edit')" @submit.prevent="save">
          <Section class="details" title="Details"><FieldList :fields="details.fields" :values="state.values" :errors="valueErrors" @change="(id, value) => change('values', id, value)" /></Section>
          <div class="contents">
            <Section v-if="builder" :title="type.name"><component :is="builder" class="builder" :fields="type.fields" :values="state.content" :errors="errorsWithin(errors, 'content.')" @change="(id, value) => change('content', id, value)" /></Section>
            <template v-else>
              <Section v-for="group of groupFields(type.fields)" :key="group.name" :title="group.name ?? type.name"><FieldList :fields="group.fields" :values="state.content" :errors="errorsWithin(errors, 'content.')" :hide-label="group.name ?? (group.fields.length === 1 ? type.name : null)" @change="(id, value) => change('content', id, value)" /></Section>
            </template>
          </div>
        </form>
        <Section v-if="preview" class="preview" title="Preview"><component :is="preview" :values="state.content" :fields="type.fields" /></Section>
      </div>
      <RemoveModal v-if="removing" :name="entry.title" :item="details.item" :busy="saving" :failed="saveFailed" @confirm="removeEntry" @close="removing = false" />
      <SaveBar v-if="editing && (changed || saveFailed && !removing)" form="entry-form" :saving="saving" :failed="saveFailed && !removing" :blocked="blocked" @reset="reset" />
      <SaveBar v-else-if="!editing && !choosing" form="entry-form" :text="`This ${details.item} hasn't been created yet`" reset="Cancel" submit="Create" :saving="saving" :failed="saveFailed" :blocked="blocked" @reset="leave" />
    </template>
    <div v-else-if="loadFailed" class="failed">
      <p>This page couldn't be loaded. Please try again later.</p>
      <Button @click="open">Try again</Button>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .editor-page
    flex: 1
    display: flex
    flex-direction: column

  p
    margin: 4px 0 0
    color: var(--dc-text-muted)

  .type-name
    display: flex
    align-items: center
    gap: 8px
    margin-top: 4px
    color: var(--dc-text-muted)

    svg
      width: 18px
      height: 18px
      fill: var(--color-blue-light)

  .columns, .contents
    display: grid
    grid-template-columns: minmax(0, 1fr)
    align-items: start
    gap: 24px

  .columns
    margin-bottom: 24px

  form
    display: contents

  .columns :deep(.fields), .preview > :deep(:not(h2)), .builder
    padding: 20px

  @container dashboard (min-width: 860px)
    .columns
      grid-template-columns: 300px minmax(0, 1fr)

      &.previewed
        grid-template-columns: minmax(0, 1fr) 400px
        grid-template-rows: auto 1fr

        .contents
          grid-column: 1

        .preview
          grid-column: 2
          grid-row: 1 / span 2

    .columns:not(.previewed) .details, .preview
      position: sticky
      top: calc(var(--header-height) + var(--menu-height) + 20px)

    .preview
      max-height: calc(100vh - var(--header-height) - var(--menu-height) - 40px)
      overflow: hidden auto

  @container dashboard (min-width: 1240px)
    .columns
      grid-template-columns: 340px minmax(0, 1fr)

      &.previewed
        grid-template-columns: 340px minmax(0, 1fr) 440px
        grid-template-rows: auto

        .contents
          grid-column: 2

        .preview
          grid-column: 3
          grid-row: 1

    .columns.previewed .details
      position: sticky
      top: calc(var(--header-height) + var(--menu-height) + 20px)
</style>
