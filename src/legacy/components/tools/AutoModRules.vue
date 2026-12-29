<script setup>
  import { ref, computed } from "vue"
  import Icon from "../Icon.js"
  import PageHeading from "../dashboard/PageHeading.vue"
  import BotText from "../settings/BotText.vue"
  import Button from "../ui/Button.vue"
  import ConfirmModal from "../ui/ConfirmModal.vue"
  import Panel from "../ui/Panel.vue"
  import { useTool } from "../../lib/tool.js"

  const props = defineProps({ target: Object, page: Object, back: String, backName: String })

  const { details, loadFailed, open, act } = useTool(props.target, props.page.tool)

  const working = ref()
  const addingAll = ref(false)
  const failed = ref(false)
  const removing = ref()

  const missing = computed(() => details.value.rules.filter(rule => !rule.added))
  const locked = computed(() => !!working.value || addingAll.value || !!details.value.problem)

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

  function remove() {
    const rule = removing.value
    removing.value = null
    change("remove", rule)
  }
</script>

<template>
  <div class="automod">
    <PageHeading :title="page.name" :back="back" :back-name="backName">
      <BotText class="about" :text="`${page.description}. Each rule can be customised further in the server's AutoMod settings in Discord.`" />
      <template v-if="details && (addingAll || missing.length > 1)" #actions>
        <Button icon="add" :disabled="locked" :loading="addingAll" @click="addAll">Add all</Button>
      </template>
    </PageHeading>
    <template v-if="details">
      <BotText v-if="details.problem" class="notice" role="alert" :text="details.problem" />
      <div v-else-if="details.error" class="notice" role="alert">Discord didn't accept that: {{ details.error }}</div>
      <div v-else-if="failed" class="notice" role="alert">Something went wrong. Please try again.</div>
      <Panel class="rules">
        <div v-for="rule of details.rules" :key="rule.id" class="rule">
          <div class="text">
            <div class="name">{{ rule.name }}</div>
            <BotText class="description" :text="rule.description" />
          </div>
          <div class="state">
            <span v-if="rule.added" class="added"><Icon name="check" />{{ rule.enabled ? "Added" : "Added, but turned off in Discord" }}</span>
            <Button v-if="rule.added" secondary :disabled="locked" :loading="working === rule.id" @click="removing = rule">Remove</Button>
            <Button v-else :disabled="locked" :loading="working === rule.id" @click="change('add', rule)">Add</Button>
          </div>
        </div>
      </Panel>
      <ConfirmModal v-if="removing" :title="`Remove ${removing.name}?`" confirm="Remove" @confirm="remove" @close="removing = null">
        This rule will be deleted from the server's AutoMod, along with any changes made to it in Discord.
      </ConfirmModal>
    </template>
    <div v-else-if="loadFailed" class="failed">
      <p>This page couldn't be loaded. Please try again later.</p>
      <Button @click="open">Try again</Button>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .automod
    flex: 1
    display: flex
    flex-direction: column

  .about
    margin-top: 4px
    color: var(--dc-text-muted)

  .notice
    margin-bottom: 16px
    color: var(--dc-required)

  .rules
    margin-bottom: 24px

  .rule
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: 12px 32px
    padding: 20px

    & + .rule
      border-top: 1px solid var(--color-grey-lighter)

  .text
    flex: 1 1 320px
    min-width: 0

  .name
    font-size: 1.1rem
    font-weight: 700

  .description
    margin-top: 4px
    color: var(--dc-text-muted)

  .state
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: 12px 16px
    margin-left: auto

  .added
    display: flex
    align-items: center
    gap: 6px
    color: var(--dc-text-muted)

    svg
      width: 18px
      height: 18px
      fill: var(--dc-green)

  .button
    box-shadow: none
</style>
