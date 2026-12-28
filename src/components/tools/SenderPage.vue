<script setup>
  import { ref } from "vue"
  import PageHeading from "../dashboard/PageHeading.vue"
  import BotText from "../settings/BotText.vue"
  import Button from "../ui/Button.vue"
  import ConfirmModal from "../ui/ConfirmModal.vue"
  import Section from "../ui/Section.vue"
  import Select from "../ui/Select.vue"

  const props = defineProps({ page: Object, back: String, backName: String, sender: Object, name: String, empty: Boolean, unsendable: Boolean, blocker: String, notice: String, clearNote: { type: String, default: "This can't be undone." } })

  const clearing = ref(false)

  function clear() {
    props.sender.clear()
    clearing.value = false
  }
</script>

<template>
  <div class="sender-page">
    <PageHeading :title="page.name" :back="back" :back-name="backName">
      <BotText class="about" :text="page.description" />
    </PageHeading>
    <template v-if="sender.details && sender.draft">
      <Section class="destination">
        <div class="bar">
          <Select class="channel" label="Channel" placeholder="Choose a channel" :options="sender.details.channels" :invalid="!!sender.errors.channel" :model-value="sender.draft.channel" @update:model-value="sender.change(null, 'channel', $event)" />
          <div v-if="sender.sent" class="status" role="status">Sent to {{ sender.sent.channel }}. <a :href="sender.sent.url" target="_blank" rel="noopener">View the message</a></div>
          <div v-else-if="sender.failed" class="status failed" role="alert">The {{ name }} couldn't be sent. Please try again.</div>
          <BotText v-else-if="sender.errors.channel" class="status failed" role="alert" :text="sender.errors.channel" />
          <BotText v-else-if="notice" class="status failed" role="alert" :text="notice" />
          <div v-else-if="Object.keys(sender.errors).length" class="status failed" role="alert">The {{ name }} wasn't sent. Fix the problems in it and try again.</div>
          <div v-else-if="blocker" class="status">{{ blocker }}</div>
          <div class="buttons">
            <Button secondary :disabled="sender.busy || empty" @click="clearing = true">Clear</Button>
            <Button :disabled="sender.busy || unsendable || !!blocker || !!notice" @click="sender.send">{{ sender.busy ? "Sending…" : `Send ${name}` }}</Button>
          </div>
        </div>
      </Section>
      <div class="columns"><slot /></div>
      <ConfirmModal v-if="clearing" :title="`Clear the ${name}?`" confirm="Clear" @confirm="clear" @close="clearing = false">Everything in the {{ name }} will be removed. {{ clearNote }}</ConfirmModal>
    </template>
    <div v-else-if="sender.loadFailed" class="load-failed">
      <p>This page couldn't be loaded. Please try again later.</p>
      <Button @click="sender.open">Try again</Button>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .sender-page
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

    :deep(.stack)
      display: flex
      flex-direction: column
      gap: 24px
      min-width: 0

    :deep(.section > :not(h2))
      padding: 20px

  @container dashboard (min-width: 860px)
    .columns
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr)

      > :deep(.preview)
        position: sticky
        top: calc(var(--header-height) + var(--menu-height) + 20px)
        max-height: calc(100vh - var(--header-height) - var(--menu-height) - 40px)
        overflow: hidden auto
</style>
