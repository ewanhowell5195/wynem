<script setup>
  import { reactive, computed } from "vue"
  import SenderPage from "./SenderPage.vue"
  import EmbedBuilder from "../embed/EmbedBuilder.vue"
  import EmbedPreview from "../previews/EmbedPreview.vue"
  import Section from "../ui/Section.vue"
  import { embedBlocker, embedData, rulesEmbeds } from "../../lib/embed.js"
  import { emptyValues, errorsWithin, same } from "../../lib/fields.js"
  import { useSender } from "../../lib/sender.js"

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
    <Section title="Embed">
      <EmbedBuilder :fields="sender.details.fields" :values="sender.draft.content" :errors="errorsWithin(sender.errors, 'content.')" :count="result.characters" hint="Placeholders are filled in when the embed is sent" @change="(id, value) => sender.change('content', id, value)">
        <template #description-end><div v-if="count" class="rules">{{ count === 1 ? "The server's rule is added here" : `The server's ${count} rules are added here` }}</div></template>
      </EmbedBuilder>
    </Section>
    <Section class="preview" title="Preview"><EmbedPreview :values="sender.draft.content" :fields="sender.details.fields" :embeds="result.embeds" /></Section>
  </SenderPage>
</template>

<style lang="stylus" scoped>
  @import "../../styles/dashed.styl"

  .rules
    width: fit-content
    max-width: 100%
    margin-top: 4px
    padding: 1px 7px
    dashed-outline()
    border-radius: 4px
    color: var(--dc-text-faint)
    white-space: normal
    user-select: none
</style>
