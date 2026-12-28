<script>
  const drafts = new Map()
</script>

<script setup>
  import { ref, computed } from "vue"
  import { useRoute } from "vue-router"
  import EmbedBuilder from "./EmbedBuilder.vue"
  import PageHeading from "../dashboard/PageHeading.vue"
  import EmbedPreview from "../previews/EmbedPreview.vue"
  import BotText from "../settings/BotText.vue"
  import Button from "../ui/Button.vue"
  import ConfirmModal from "../ui/ConfirmModal.vue"
  import Section from "../ui/Section.vue"
  import Select from "../ui/Select.vue"
  import { notFound } from "../../router.js"
  import { requestData } from "../../lib/account.js"
  import { MAX_CHARACTERS, countCharacters } from "../../lib/embed.js"
  import { emptyValues, errorsWithout, same } from "../../lib/fields.js"

  const props = defineProps({ target: Object, page: Object, back: String, backName: String })

  const route = useRoute()
  const path = `/tools/${props.target.id}/embed`

  const details = ref()
  const draft = ref()
  const errors = ref({})
  const loadFailed = ref(false)
  const busy = ref(false)
  const failed = ref(false)
  const sent = ref()

  const clearing = ref(false)

  const isEmpty = computed(() => same(draft.value.content, emptyValues(details.value.fields)))

  const blocker = computed(() => {
    if (isEmpty.value) return ""
    const unfinished = draft.value.content.fields.findIndex(field => !field.name.trim() && !field.value.trim())
    if (unfinished >= 0) return `Field ${unfinished + 1} needs a name or a value before the embed can be sent.`
    if (countCharacters(draft.value.content) > MAX_CHARACTERS) return `The embed is over the ${MAX_CHARACTERS.toLocaleString()} character limit.`
    if (!draft.value.channel) return "Choose a channel to send the embed to."
    return ""
  })

  function start(values) {
    draft.value = values
    drafts.set(props.target.id, values)
  }

  async function open() {
    loadFailed.value = false
    try {
      details.value = await requestData(path)
      if (details.value) start(drafts.get(props.target.id) ?? { channel: "", content: emptyValues(details.value.fields) })
    } catch (err) {
      if (err.status === 404) return notFound(route)
      console.error(err)
      loadFailed.value = true
    }
  }

  function change(part, id, value) {
    if (part) draft.value[part][id] = value
    else draft.value[id] = value
    errors.value = errorsWithout(errors.value, id)
    sent.value = null
    failed.value = false
  }

  function clear() {
    start({ channel: draft.value.channel, content: emptyValues(details.value.fields) })
    errors.value = {}
    sent.value = null
    failed.value = false
    clearing.value = false
  }

  async function send() {
    busy.value = true
    failed.value = false
    sent.value = null
    try {
      const result = await requestData(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(draft.value) })
      if (!result) return
      errors.value = result.errors ?? {}
      if (result.url) sent.value = { url: result.url, channel: details.value.channels.find(channel => channel.value === draft.value.channel)?.label }
    } catch (err) {
      console.error(err)
      failed.value = true
    } finally {
      busy.value = false
    }
  }

  open()
</script>

<template>
  <div class="embed-sender">
    <PageHeading :title="page.name" :back="back" :back-name="backName">
      <BotText class="about" :text="page.description" />
    </PageHeading>
    <template v-if="details && draft">
      <Section class="destination">
        <div class="bar">
          <Select class="channel" label="Channel" placeholder="Choose a channel" :options="details.channels" :invalid="!!errors.channel" :model-value="draft.channel" @update:model-value="change(null, 'channel', $event)" />
          <div v-if="sent" class="status" role="status">Sent to {{ sent.channel }}. <a :href="sent.url" target="_blank" rel="noopener">View the message</a></div>
          <div v-else-if="failed" class="status failed" role="alert">The embed couldn't be sent. Please try again.</div>
          <BotText v-else-if="errors.channel" class="status failed" role="alert" :text="errors.channel" />
          <div v-else-if="Object.keys(errors).length" class="status failed" role="alert">The embed wasn't sent. Fix the problems in it and try again.</div>
          <div v-else-if="blocker" class="status">{{ blocker }}</div>
          <div class="buttons">
            <Button secondary :disabled="busy || isEmpty" @click="clearing = true">Clear</Button>
            <Button :disabled="busy || isEmpty || !!blocker" @click="send">{{ busy ? "Sending…" : "Send embed" }}</Button>
          </div>
        </div>
      </Section>
      <div class="columns">
        <Section title="Embed"><EmbedBuilder class="builder" :fields="details.fields" :values="draft.content" :errors="errorsWithout(errors, 'channel')" hint="Placeholders are filled in when the embed is sent" @change="(id, value) => change('content', id, value)" /></Section>
        <Section class="preview" title="Preview"><EmbedPreview :values="draft.content" :fields="details.fields" /></Section>
      </div>
      <ConfirmModal v-if="clearing" title="Clear the embed?" confirm="Clear" @confirm="clear" @close="clearing = false">Everything in the embed will be removed. This can't be undone.</ConfirmModal>
    </template>
    <div v-else-if="loadFailed" class="load-failed">
      <p>This page couldn't be loaded. Please try again later.</p>
      <Button @click="open">Try again</Button>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .embed-sender
    flex: 1
    display: flex
    flex-direction: column

  .about
    margin-top: 4px
    color: var(--dc-text-muted)

  .destination
    margin-bottom: 24px

  .bar
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: 12px 16px
    padding: 16px 20px

  .channel
    flex: 1 1 240px
    max-width: 340px

  .status
    flex: 1 1 200px
    color: var(--dc-text-muted)

    &.failed
      color: var(--dc-required)

    a
      color: var(--dc-link)

  .buttons
    display: flex
    gap: 12px
    margin-left: auto

  .columns
    display: grid
    grid-template-columns: minmax(0, 1fr)
    align-items: start
    gap: 24px
    margin-bottom: 24px

  .builder, .preview > :deep(:not(h2))
    padding: 20px

  @container dashboard (min-width: 860px)
    .columns
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr)

    .preview
      position: sticky
      top: calc(var(--header-height) + var(--menu-height) + 20px)
      max-height: calc(100vh - var(--header-height) - var(--menu-height) - 40px)
      overflow: hidden auto
</style>
