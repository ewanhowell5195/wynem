<script>
  const drafts = new Map()
</script>

<script setup>
  import { ref, computed } from "vue"
  import { useRoute } from "vue-router"
  import EmbedBuilder from "./EmbedBuilder.vue"
  import PageHeading from "../dashboard/PageHeading.vue"
  import FieldList from "../lists/FieldList.vue"
  import BotText from "../settings/BotText.vue"
  import Button from "../ui/Button.vue"
  import Section from "../ui/Section.vue"
  import { notFound } from "../../router.js"
  import { requestData } from "../../lib/account.js"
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

  const destination = computed(() => [{ id: "channel", input: "channel", label: "Channel", description: "Where the embed will be sent", options: details.value.channels, current: [] }])
  const isEmpty = computed(() => same(draft.value.content, emptyValues(details.value.fields)))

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
    <div v-if="details && draft" class="columns">
      <Section class="destination" title="Send to">
        <FieldList :fields="destination" :values="draft" :errors="errors" hide-label="Channel" @change="(id, value) => change(null, id, value)" />
        <div class="send">
          <Button :disabled="busy || !draft.channel || isEmpty" @click="send">{{ busy ? "Sending…" : "Send embed" }}</Button>
          <Button secondary :disabled="busy || isEmpty" @click="clear">Clear</Button>
        </div>
        <div v-if="sent" class="status" role="status">Sent to {{ sent.channel }}. <a :href="sent.url" target="_blank" rel="noopener">View the message</a></div>
        <div v-else-if="failed" class="status failed" role="alert">The embed couldn't be sent. Please try again.</div>
        <div v-else-if="Object.keys(errorsWithout(errors, 'channel')).length" class="status failed" role="alert">The embed wasn't sent. Fix the problems in it and try again.</div>
      </Section>
      <Section title="Embed"><EmbedBuilder class="builder" :fields="details.fields" :values="draft.content" :errors="errorsWithout(errors, 'channel')" hint="Placeholders are filled in when the embed is sent" @change="(id, value) => change('content', id, value)" /></Section>
    </div>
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

  .columns
    display: grid
    grid-template-columns: minmax(0, 1fr)
    align-items: start
    gap: 24px
    margin-bottom: 24px

  .destination :deep(.fields), .builder
    padding: 20px

  .send
    display: flex
    flex-wrap: wrap
    gap: 12px
    padding: 0 20px 20px

    .button
      flex: 1 1 auto
      padding-inline: 16px

  .status
    padding: 0 20px 20px
    color: var(--dc-text-muted)

    &.failed
      color: var(--dc-required)

    a
      color: var(--dc-link)

  @container dashboard (min-width: 860px)
    .columns
      grid-template-columns: 300px minmax(0, 1fr)

    .destination
      position: sticky
      top: calc(var(--header-height) + var(--menu-height) + 20px)
</style>
