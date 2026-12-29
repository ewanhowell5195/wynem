<script setup>
  import { ref } from "vue"
  import Button from "../ui/Button.vue"
  import ConfirmModal from "../ui/ConfirmModal.vue"
  import SettingRow from "../settings/SettingRow.vue"
  import { request } from "../../lib/account.js"
  import { expireSettings, useSections } from "../../lib/settings.js"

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
  <SettingRow class="row" inline name="Reset Wynem" description="Delete everything Wynem has stored for this server and put its settings back to their defaults">
    <Button danger :disabled="busy" @click="ask">Reset</Button>
    <div v-if="done" class="message" role="status">Wynem has been reset in this server</div>
  </SettingRow>
  <ConfirmModal v-if="asking" :title="`Reset Wynem in ${target.name}?`" confirm="Reset" :busy="busy" :failed="failed" @confirm="reset" @close="asking = false">
    Everything Wynem has stored for this server will be deleted, including its settings, custom commands, FAQs and moderation records. This can't be undone.
  </ConfirmModal>
</template>

<style lang="stylus" scoped>
  .row
    padding: 20px

  .button
    box-shadow: none

  .message
    margin-top: 8px
</style>
