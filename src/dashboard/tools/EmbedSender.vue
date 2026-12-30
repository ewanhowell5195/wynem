<script setup>
  import { reactive, computed } from "vue"
  import { embedBlocker } from "../../lib/embed.js"
  import { emptyValues, errorsWithin, same } from "../../lib/fields.js"
  import { useSender } from "../../lib/sender.js"
  import EmbedBuilder from "../embed/EmbedBuilder.vue"
  import PageSection from "../PageSection.vue"
  import EmbedPreview from "../previews/EmbedPreview.vue"
  import Sticky from "../Sticky.vue"
  import SenderPage from "./SenderPage.vue"

  const props = defineProps({ target: Object, page: Object, back: String, backName: String })

  const empty = details => ({ content: emptyValues(details.fields) })
  const sender = reactive(useSender(props.target, props.page.tool, empty))

  const isEmpty = computed(() => !sender.draft || same(sender.draft.content, empty(sender.details).content))
  const blocker = computed(() => isEmpty.value ? "" : embedBlocker(sender.draft.content) ?? (sender.draft.channel ? "" : "Choose a channel to send the embed to."))
</script>

<template>
  <SenderPage :page="page" :back="back" :back-name="backName" :sender="sender" name="embed" :empty="isEmpty" :unsendable="isEmpty" :blocker="blocker">
    <PageSection title="Embed">
      <EmbedBuilder :fields="sender.details.fields" :values="sender.draft.content" :errors="errorsWithin(sender.errors, 'content.')" hint="Placeholders are filled in when the embed is sent" @change="(id, value) => sender.change('content', id, value)" />
    </PageSection>
    <Sticky><PageSection title="Preview"><EmbedPreview :values="sender.draft.content" :fields="sender.details.fields" /></PageSection></Sticky>
  </SenderPage>
</template>
