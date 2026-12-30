<script setup>
  import { ref } from "vue"
  import Button from "../kit/Button.vue"
  import ConfirmModal from "../kit/ConfirmModal.vue"
  import SettingRow from "../kit/SettingRow.vue"
  import { request } from "../lib/account.js"
  import { expireSettings, useSections } from "../lib/settings.js"
  import BotText from "./BotText.vue"

  const props = defineProps({ target: Object })

  const { load } = useSections(props.target.id)

  const asking = ref(false)
  const busy = ref(false)
  const failed = ref(false)
  const done = ref(false)

  function ask() {
    asking.value = true
    failed.value = false
    done.value = false
  }

  async function reset() {
    busy.value = true
    failed.value = false
    try {
      await request(`/reset/${props.target.id}`, { method: "POST", headers: { "Content-Type": "application/json" } })
      asking.value = false
      done.value = true
    } catch (err) {
      console.error(err)
      failed.value = true
    } finally {
      busy.value = false
    }
    if (!done.value) return
    expireSettings(props.target.id)
    await load()
  }
</script>

<template>
  <SettingRow label="Reset Wynem" description="Delete everything Wynem has stored for this server and put its settings back to their defaults">
    <template v-if="done" #about><BotText role="status" text="Wynem has been reset in this server" /></template>
    <Button danger @click="ask">Reset</Button>
    <ConfirmModal v-model="asking" :title="`Reset Wynem in ${target.name}?`" confirm="Reset" :busy="busy" :failed="failed" @confirm="reset">Everything Wynem has stored for this server will be deleted, including its settings, custom commands, FAQs, and moderation records. This cannot be undone.</ConfirmModal>
  </SettingRow>
</template>
