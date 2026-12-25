<script>
  const known = new Map()
</script>

<script setup>
  import { ref } from "vue"
  import { saveAs } from "file-saver"
  import Button from "../ui/Button.vue"
  import Section from "../ui/Section.vue"
  import { request } from "../../lib/account.js"

  const props = defineProps({ target: String })

  const personal = props.target === "personal"

  const allowed = ref(personal || known.get(props.target))
  const exporting = ref(false)
  const message = ref()

  async function checkAllowed() {
    allowed.value = await request(`/export/${props.target}/allowed`).then(r => r.json()).then(e => e.allowed)
    known.set(props.target, allowed.value)
  }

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

  if (!personal) checkAllowed()
</script>

<template>
  <Section v-if="allowed" title="Data">
    <div class="export">
      <div class="about">
        <div class="name">Export data</div>
        <div class="description">Download the data Wynem has stored about {{ personal ? "you" : "this server" }}</div>
        <div v-if="message" class="message" role="status">{{ message }}</div>
      </div>
      <Button icon="download" :disabled="exporting" @click="exportData">Export</Button>
    </div>
  </Section>
</template>

<style lang="stylus" scoped>
  .export
    display: flex
    align-items: center
    gap: 12px 32px
    padding: 20px

  .about
    flex: 1
    min-width: 0

  .name
    font-size: 1.1rem
    font-weight: 700

  .description
    margin-top: 4px
    color: var(--dc-text-muted)

  .message
    margin-top: 8px

  @media only screen and (max-width: 768px)
    .export
      flex-direction: column
      align-items: stretch
</style>
