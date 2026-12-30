<script setup>
  import { ref } from "vue"
  import { saveAs } from "file-saver"
  import Button from "../kit/Button.vue"
  import SettingRow from "../kit/SettingRow.vue"
  import { request } from "../lib/account.js"
  import BotText from "./BotText.vue"
  import Problem from "./Problem.vue"

  const props = defineProps({ target: String })

  const personal = props.target === "personal"

  const exporting = ref(false)
  const failed = ref(false)
  const empty = ref(false)

  async function exportData() {
    exporting.value = true
    failed.value = empty.value = false
    try {
      const r = await request(`/export/${props.target}`)
      if (r.status === 204) empty.value = true
      else saveAs(await r.blob(), personal ? "userData.json" : "serverData.json")
    } catch (err) {
      console.error(err)
      failed.value = true
    }
    exporting.value = false
  }
</script>

<template>
  <SettingRow label="Export data" :description="`Download the data Wynem has stored about ${personal ? 'you' : 'this server'}`">
    <template #about>
      <BotText v-if="empty" role="status" :text="`There is no data stored for ${personal ? 'you' : 'this server'}`" />
      <Problem v-if="failed" text="Your data could not be exported. Please try again later." />
    </template>
    <Button secondary icon="download" :loading="exporting" @click="exportData">Export</Button>
  </SettingRow>
</template>
