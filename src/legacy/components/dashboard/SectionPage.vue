<script setup>
  import { ref, computed, watchEffect } from "vue"
  import { useRouter } from "vue-router"
  import CategoryPage from "./CategoryPage.vue"
  import PageHeading from "./PageHeading.vue"
  import SystemPage from "./SystemPage.vue"
  import ListPage from "../lists/ListPage.vue"
  import AutoModRules from "../tools/AutoModRules.vue"
  import ButtonRolesSender from "../tools/ButtonRolesSender.vue"
  import EmbedSender from "../tools/EmbedSender.vue"
  import ModerationRecords from "../tools/ModerationRecords.vue"
  import RulesEmbedSender from "../tools/RulesEmbedSender.vue"
  import Button from "../ui/Button.vue"
  import { loadServers } from "../../lib/account.js"
  import { findCategory, findListField, useSections } from "../../lib/settings.js"

  const props = defineProps({ target: Object, page: String })

  const tools = { embed: EmbedSender, rulesEmbed: RulesEmbedSender, buttonRoles: ButtonRolesSender, records: ModerationRecords, autoMod: AutoModRules }

  const router = useRouter()
  const { sections, load } = useSections(props.target.id)

  const root = `/dashboard/${props.target.id}`

  const failed = ref(false)
  const category = computed(() => findCategory(sections.value, props.page))
  const found = computed(() => category.value?.pages.find(page => page.id === props.page))
  const back = computed(() => category.value ? { back: `${root}/${category.value.id}`, backName: category.value.name } : { back: root, backName: props.target.name })

  async function open() {
    failed.value = false
    try {
      await load()
    } catch (err) {
      if (err.status === 404) return loadServers()
      console.error(err)
      failed.value = true
    }
  }

  watchEffect(() => {
    const first = sections.value?.categories[0]
    if (!props.page && first) router.replace(`${root}/${first.id}`)
  })

  if (!sections.value) open()
</script>

<template>
  <div class="section-page">
    <CategoryPage v-if="category && !found" :target="target" :category="category" />
    <component v-else-if="found?.tool" :is="tools[found.tool]" v-bind="back" :key="target.id" :target="target" :page="found" />
    <SystemPage v-else-if="found && !findListField(found)" v-bind="back" :target="target" :page="found" />
    <ListPage v-else-if="sections && page" v-bind="back" :target="target" :page="page" :section="found" />
    <div v-else>
      <PageHeading back="/dashboard" back-name="all servers" />
      <p v-if="sections && !sections.categories.length">There are no settings you can change here.</p>
      <div v-else-if="failed" class="failed">
        <p>This page couldn't be loaded. Please try again later.</p>
        <Button @click="open">Try again</Button>
      </div>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .section-page
    flex: 1
    display: flex
    flex-direction: column
    --color-inset: var(--color-grey-light)
</style>
