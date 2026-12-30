<script setup>
  import { ref, computed } from "vue"
  import Button from "../../kit/Button.vue"
  import ConfirmModal from "../../kit/ConfirmModal.vue"
  import Failed from "../../kit/Failed.vue"
  import Loading from "../../kit/Loading.vue"
  import Notice from "../../kit/Notice.vue"
  import Panel from "../../kit/Panel.vue"
  import Select from "../../kit/Select.vue"
  import BotText from "../BotText.vue"
  import PageHeading from "../PageHeading.vue"

  const props = defineProps({ page: Object, back: String, backName: String, sender: Object, name: String, empty: Boolean, unsendable: Boolean, blocker: String, notice: String, clearNote: { type: String, default: "This cannot be undone." } })

  const clearing = ref(false)

  const problem = computed(() => {
    if (props.sender.failed) return `The ${props.name} could not be sent. Please try again.`
    if (props.sender.errors.channel || props.notice) return props.sender.errors.channel || props.notice
    if (Object.keys(props.sender.errors).length) return `The ${props.name} was not sent. Fix the problems in it and try again.`
  })

  function clear() {
    props.sender.clear()
    clearing.value = false
  }
</script>

<template>
  <PageHeading :title="page.name" :back="back" :back-name="backName"><BotText :text="page.description" /></PageHeading>
  <template v-if="sender.details && sender.draft">
    <Panel padded class="destination">
      <div class="bar">
        <Select class="channel" aria-label="Channel" placeholder="Choose a channel" :options="sender.details.channels" :searchable="sender.details.channels.length > 10" :invalid="!!sender.errors.channel" :model-value="sender.draft.channel" @update:model-value="sender.change(null, 'channel', $event)" />
        <p v-if="blocker && !problem && !sender.sent" class="blocker">{{ blocker }}</p>
        <div class="buttons">
          <Button secondary :disabled="sender.busy || empty" @click="clearing = true">Clear</Button>
          <Button :loading="sender.busy" :disabled="unsendable || !!blocker || !!notice" @click="sender.send">Send {{ name }}</Button>
        </div>
      </div>
      <Notice v-if="sender.sent" type="success" role="status">Sent to {{ sender.sent.channel }}. <a :href="sender.sent.url" target="_blank" rel="noopener">View the message</a></Notice>
      <Notice v-else-if="problem" type="danger" role="alert"><BotText tag="span" :text="problem" /></Notice>
    </Panel>
    <div class="columns"><slot></slot></div>
    <ConfirmModal v-model="clearing" :title="`Clear the ${name}?`" confirm="Clear" @confirm="clear">Everything in the {{ name }} will be removed. {{ clearNote }}</ConfirmModal>
  </template>
  <Failed v-else-if="sender.loadFailed" @retry="sender.open">This page could not be loaded. Please try again later.</Failed>
  <Loading v-else />
</template>

<style lang="stylus" scoped>
  .destination
    margin-bottom: var(--ui-space-7)

  .bar
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: var(--ui-space-3) var(--ui-space-4)

  .bar > .field, .bar > .channel
    flex: 1 1 240px
    max-width: 340px

  .blocker
    flex: 1 1 200px
    margin: 0
    color: var(--ui-text-muted)
    font: var(--ui-type-small)

  .buttons
    display: flex
    gap: var(--ui-space-2)
    margin-left: auto

  .notice
    margin-top: var(--ui-space-4)

    .bot-text
      color: inherit

    a
      color: var(--ui-blue-text)

  .columns
    display: grid
    grid-template-columns: minmax(0, 1fr)
    align-items: start
    gap: var(--ui-space-8) var(--ui-space-6)
    margin-bottom: var(--ui-space-5)

    :deep(.stack)
      display: flex
      flex-direction: column
      gap: var(--ui-space-8)
      min-width: 0

  @container dashboard (max-width: 600px)
    .bar > .field, .bar > .channel
      max-width: none

    .buttons
      width: 100%

      .button
        flex: 1

  @container dashboard (min-width: 860px)
    .columns
      grid-template-columns: repeat(2, minmax(0, 1fr))
</style>
