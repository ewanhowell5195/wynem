<script setup>
  import { reactive, computed } from "vue"
  import { embedBlocker, embedData, rulesEmbeds } from "../../lib/embed.js"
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

  const count = computed(() => sender.details?.rules.length)
  const isEmpty = computed(() => !sender.draft || same(sender.draft.content, empty(sender.details).content))
  const result = computed(() => rulesEmbeds(embedData(sender.draft.content), sender.details.rules, sender.details))
  const notice = computed(() => count.value === 0 ? "This server has no rules yet. Add some on the Rules page first." : sender.errors.rules)
  const blocker = computed(() => !sender.draft || notice.value ? "" : embedBlocker(sender.draft.content, result.value.characters) ?? (sender.draft.channel ? "" : "Choose a channel to send the rules to."))
</script>

<template>
  <SenderPage :page="page" :back="back" :back-name="backName" :sender="sender" name="rules embed" :empty="isEmpty" :blocker="blocker" :notice="notice" clear-note="The server's rules are not affected.">
    <PageSection title="Embed">
      <EmbedBuilder :fields="sender.details.fields" :values="sender.draft.content" :errors="errorsWithin(sender.errors, 'content.')" :count="result.characters" hint="Placeholders are filled in when the embed is sent" @change="(id, value) => sender.change('content', id, value)">
        <template #description-end><div v-if="count" class="rules">{{ count === 1 ? "1 rule goes here" : `${count} rules go here` }}</div></template>
      </EmbedBuilder>
    </PageSection>
    <Sticky><PageSection title="Preview"><EmbedPreview :values="sender.draft.content" :fields="sender.details.fields" :embeds="result.embeds" /></PageSection></Sticky>
  </SenderPage>
</template>

<style lang="stylus" scoped>
  .rules
    display: flex
    align-items: center
    gap: var(--ui-space-3)
    margin-top: var(--ui-space-3)
    color: var(--ui-blue-text)
    font: var(--ui-type-small)
    font-weight: 600
    white-space: nowrap
    cursor: default
    user-select: none

    &::before, &::after
      content: ""
      flex: 1
      height: 2px
      border-radius: 1px
      background-color: var(--ui-blue)
</style>
