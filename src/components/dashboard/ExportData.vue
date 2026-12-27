<script setup>
  import { ref } from "vue"
  import { saveAs } from "file-saver"
  import Button from "../ui/Button.vue"
  import Panel from "../ui/Panel.vue"
  import SettingRow from "../settings/SettingRow.vue"
  import { request } from "../../lib/account.js"

  const props = defineProps({ target: String })

  const personal = props.target === "personal"

  const exporting = ref(false)
  const message = ref()

  async function exportData() {
    exporting.value = true
    message.value = null
    try {
      const r = await request(`/export/${props.target}`)
      if (r.status === 204) message.value = `There is no data stored for ${personal ? "you" : "this server"}`
      else saveAs(await r.blob(), personal ? "userData.json" : "serverData.json")
    } catch (err) {
      console.error(err)
      message.value = "Your data couldn't be exported. Please try again later."
    }
    exporting.value = false
  }
</script>

<template>
  <Panel>
    <SettingRow class="row" inline name="Export data" :description="`Download the data Wynem has stored about ${personal ? 'you' : 'this server'}`">
      <Button icon="download" :disabled="exporting" @click="exportData">Export</Button>
      <div v-if="message" class="message" role="status">{{ message }}</div>
    </SettingRow>
  </Panel>
</template>

<style lang="stylus" scoped>
  .row
    padding: 20px

  .button
    box-shadow: none

  .message
    margin-top: 8px
</style>
