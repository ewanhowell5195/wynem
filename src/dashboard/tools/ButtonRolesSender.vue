<script setup>
  import { reactive, computed } from "vue"
  import DiscordButton from "../../discord/DiscordButton.vue"
  import EmbedCard from "../../discord/EmbedCard.vue"
  import Emoji from "../../kit/Emoji.vue"
  import Panel from "../../kit/Panel.vue"
  import { findOption } from "../../lib/choices.js"
  import { embedBlocker, embedData } from "../../lib/embed.js"
  import { emptyValues, errorsWithin, same } from "../../lib/fields.js"
  import { useSender } from "../../lib/sender.js"
  import EmbedBuilder from "../embed/EmbedBuilder.vue"
  import FieldList from "../lists/FieldList.vue"
  import PageSection from "../PageSection.vue"
  import MessagePanel from "../previews/MessagePanel.vue"
  import Sticky from "../Sticky.vue"
  import SenderPage from "./SenderPage.vue"

  // must match ROW_SIZE and REGIONAL_INDICATOR_A in the bot's functions/messages/buttonRolesSender.js
  const ROW_SIZE = 5
  const REGIONAL_INDICATOR_A = 127462

  const props = defineProps({ target: Object, page: Object, back: String, backName: String })

  const empty = details => Object.assign(emptyValues(details.fields), { content: emptyValues(details.embedFields) })
  const sender = reactive(useSender(props.target, props.page.tool, empty))

  const roleField = computed(() => sender.details.fields.find(field => field.id === "roles").fields.find(field => field.id === "role"))
  const roleNames = computed(() => Object.fromEntries(roleField.value.options.map(option => [option.value, option.label])))
  const placeholders = computed(() => sender.details.embedFields.find(field => field.placeholders).placeholders)

  const buttons = computed(() => sender.draft.roles.map((item, i) => {
    const name = findOption(roleField.value, item.role)?.label ?? "Unknown role"
    const label = item.emojiOnly ? "" : item.text.trim() || name
    return { role: item.role, name, label, emoji: item.emoji, style: item.colour === "grey" ? undefined : item.colour, letter: String.fromCodePoint(REGIONAL_INDICATOR_A + i), emojiOnly: item.emojiOnly }
  }))
  const rows = computed(() => Array.from({ length: Math.ceil(buttons.value.length / ROW_SIZE) }, (row, i) => buttons.value.slice(i * ROW_SIZE, (i + 1) * ROW_SIZE)))

  const embed = computed(() => {
    if (sender.draft.embed === "custom") return embedData(sender.draft.content)
    if (sender.draft.embed === "none") return null
    return {
      title: "Button roles",
      description: buttons.value.map(button => `${button.emoji || button.letter} - <@&${button.role}>${button.label ? ` - ${button.label}` : ""}`).join("\n\n"),
      footer: ["Use the buttons below to apply the roles to yourself"]
    }
  })

  const isEmpty = computed(() => !sender.draft || same(Object.assign({}, sender.draft, { channel: "" }), Object.assign({ channel: "" }, empty(sender.details))))

  const blocker = computed(() => {
    if (!sender.draft?.roles.length) return ""
    const textless = buttons.value.find(button => button.emojiOnly && !button.emoji)
    if (textless) return `${textless.name} needs an emoji to be emoji only.`
    if (sender.draft.embed === "custom") {
      if (same(sender.draft.content, emptyValues(sender.details.embedFields))) return "Fill in the custom embed, or choose a different embed option."
      const problem = embedBlocker(sender.draft.content)
      if (problem) return problem
    }
    return sender.draft.channel ? "" : "Choose a channel to send the button roles to."
  })
</script>

<template>
  <SenderPage :page="page" :back="back" :back-name="backName" :sender="sender" name="message" :empty="isEmpty" :unsendable="!sender.draft?.roles.length" :blocker="blocker" :notice="sender.details?.problem">
    <div class="stack">
      <PageSection title="Buttons">
        <Panel><FieldList :fields="sender.details.fields" :values="sender.draft" :errors="sender.errors" @change="(id, value) => sender.change(null, id, value)" /></Panel>
      </PageSection>
      <PageSection v-if="sender.draft.embed === 'custom'" title="Embed">
        <EmbedBuilder :fields="sender.details.embedFields" :values="sender.draft.content" :errors="errorsWithin(sender.errors, 'content.')" hint="Placeholders are filled in when the message is sent" @change="(id, value) => sender.change('content', id, value)" />
      </PageSection>
    </div>
    <Sticky>
      <PageSection title="Preview">
        <MessagePanel>
          <EmbedCard v-if="embed" :data="embed" untrusted :placeholders="placeholders" :roles="roleNames" />
          <div v-for="(row, y) in rows" :key="y" class="row">
            <DiscordButton v-for="button in row" :key="button.role" :data="{ style: button.style }"><Emoji v-if="button.emoji" :emoji="button.emoji" /><span v-if="button.label" class="label">{{ button.label }}</span></DiscordButton>
          </div>
          <div v-if="!rows.length" class="hint">Add a role to see its button here</div>
        </MessagePanel>
      </PageSection>
    </Sticky>
  </SenderPage>
</template>

<style lang="stylus" scoped>
  .row
    display: flex
    flex-wrap: wrap
    gap: 8px
    max-width: 100%
    margin-top: 8px

  .embed-button
    max-width: 100%

  .label
    min-width: 0
    overflow: hidden
    text-overflow: ellipsis

  .hint
    margin-top: 8px
    color: var(--dc-text-faint)
    font: var(--ui-type-small)
</style>
