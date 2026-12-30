<script setup>
  import { ref, computed } from "vue"
  import Icon from "../../components/Icon.js"
  import Button from "../../kit/Button.vue"
  import ConfirmModal from "../../kit/ConfirmModal.vue"
  import Failed from "../../kit/Failed.vue"
  import Loading from "../../kit/Loading.vue"
  import Notice from "../../kit/Notice.vue"
  import Panel from "../../kit/Panel.vue"
  import { useTool } from "../../lib/tool.js"
  import BotText from "../BotText.vue"
  import PageHeading from "../PageHeading.vue"

  const props = defineProps({ target: Object, page: Object, back: String, backName: String })

  const { details, loadFailed, open, act } = useTool(props.target, props.page.tool)

  const working = ref()
  const addingAll = ref(false)
  const failed = ref(false)
  const asking = ref(false)
  const removing = ref()

  const missing = computed(() => details.value.rules.filter(rule => !rule.added))
  const locked = computed(() => !!working.value || addingAll.value || !!details.value.problem)
  const problem = computed(() => {
    if (details.value.problem) return details.value.problem
    if (details.value.error) return `Discord did not accept that: ${details.value.error}`
    return failed.value ? "Something went wrong. Please try again." : null
  })

  async function change(action, rule) {
    working.value = rule.id
    failed.value = false
    try {
      details.value = await act(action, { rule: rule.id })
    } catch (err) {
      console.error(err)
      failed.value = true
    } finally {
      working.value = null
    }
  }

  async function addAll() {
    addingAll.value = true
    for (const rule of missing.value) {
      await change("add", rule)
      if (failed.value || details.value.error || details.value.problem) break
    }
    addingAll.value = false
  }

  function ask(rule) {
    removing.value = rule
    asking.value = true
  }

  function remove() {
    asking.value = false
    change("remove", removing.value)
  }
</script>

<template>
  <PageHeading :title="page.name" :back="back" :back-name="backName">
    <BotText :text="`${page.description}. Each rule can be customised further in the server's AutoMod settings in Discord.`" />
    <template v-if="details && (addingAll || missing.length > 1)" #actions><Button icon="add" :disabled="locked" :loading="addingAll" @click="addAll">Add all</Button></template>
  </PageHeading>
  <template v-if="details">
    <Notice v-if="problem" type="danger" role="alert"><BotText tag="span" :text="problem" /></Notice>
    <Panel>
      <div v-for="rule in details.rules" :key="rule.id" class="rule">
        <div class="text">
          <strong>{{ rule.name }}</strong>
          <BotText :text="rule.description" />
        </div>
        <div class="state">
          <span v-if="rule.added" class="added"><Icon name="check-bold" />{{ rule.enabled ? "Added" : "Added, but turned off in Discord" }}</span>
          <Button v-if="rule.added" small secondary :disabled="locked" :loading="working === rule.id" @click="ask(rule)">Remove</Button>
          <Button v-else small :disabled="locked" :loading="working === rule.id" @click="change('add', rule)">Add</Button>
        </div>
      </div>
    </Panel>
    <ConfirmModal v-model="asking" :title="`Remove ${removing?.name}?`" confirm="Remove" @confirm="remove">This rule will be deleted from the server's AutoMod, along with any changes made to it in Discord.</ConfirmModal>
  </template>
  <Failed v-else-if="loadFailed" @retry="open">This page could not be loaded. Please try again later.</Failed>
  <Loading v-else />
</template>

<style lang="stylus" scoped>
  .notice
    margin-bottom: var(--ui-space-4)

    .bot-text
      color: inherit

  .rule
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: var(--ui-space-3) var(--ui-space-7)
    padding: var(--ui-space-4) var(--ui-space-5)

    & + .rule
      border-top: 1px solid var(--ui-line)

  .text
    flex: 1 1 320px
    min-width: 0

  strong
    font: var(--ui-type-strong)

  .state
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: var(--ui-space-3) var(--ui-space-4)
    margin-left: auto

  .added
    display: flex
    align-items: center
    gap: 6px
    color: var(--ui-text-muted)
    font: var(--ui-type-small)

    svg
      width: 18px
      height: 18px
      fill: var(--ui-green)
</style>
