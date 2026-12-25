<script setup>
  import { ref } from "vue"
  import { useRoute } from "vue-router"
  import EntryList from "./EntryList.vue"
  import BotText from "../settings/BotText.vue"
  import PageHeading from "../dashboard/PageHeading.vue"
  import Button from "../ui/Button.vue"
  import Card from "../ui/Card.vue"
  import { notFound } from "../../router.js"
  import { useList } from "../../lib/lists.js"

  const props = defineProps({ target: Object, page: String })

  const route = useRoute()
  const { details, load } = useList(props.target.id, props.page)

  const parent = `/dashboard/${props.target.id}`
  const path = `${parent}/${props.page}`

  const failed = ref(false)

  const canCreate = action => details.value.actions.includes(action) && details.value.entries.length < details.value.limit

  async function open() {
    failed.value = false
    try {
      await load()
    } catch (err) {
      if (err.status === 404) return notFound(route)
      console.error(err)
      failed.value = !details.value
    }
  }

  open()
</script>

<template>
  <div class="page">
    <PageHeading :title="details?.name" :back="parent" :back-name="target.name" />
    <template v-if="details">
      <p>{{ details.description }}</p>
      <BotText class="help" :text="details.help" />
      <div class="top">
        <div class="count">{{ details.entries.length }} of {{ details.limit }} {{ details.item }}s</div>
        <div class="buttons">
          <Button v-if="canCreate('import')" secondary icon="download" :to="`${path}/import`">Import</Button>
          <Button v-if="canCreate('add')" icon="add" :to="`${path}/new`">New {{ details.item }}</Button>
        </div>
      </div>
      <EntryList v-if="details.entries.length" :entries="details.entries" :types="details.types" :path="`${path}/edit`" />
      <Card v-else class="empty">There are no {{ details.name.toLowerCase() }} yet</Card>
    </template>
    <div v-else-if="failed" class="failed">
      <p>This page couldn't be loaded. Please try again later.</p>
      <Button @click="open">Try again</Button>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .page
    max-width: 800px
    margin: 0 auto

  p
    margin-bottom: 4px

  .help
    color: var(--dc-text-muted)

  .top
    display: flex
    flex-wrap: wrap
    align-items: center
    justify-content: space-between
    gap: 12px
    min-height: 48px
    margin: 24px 0 16px

  .count
    font-weight: 700
    color: var(--dc-text-muted)

  .buttons
    display: flex
    gap: 12px

  .empty
    padding: 40px 20px
    text-align: center
    color: var(--dc-text-muted)

  @media only screen and (max-width: 480px)
    .buttons
      width: 100%

      > *
        flex: 1
</style>
