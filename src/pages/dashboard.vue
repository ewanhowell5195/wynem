<script setup>
  import { ref, computed, onMounted, onBeforeUnmount } from "vue"
  import { useRoute } from "vue-router"
  import Page from "../components/Page.vue"
  import SignIn from "../components/dashboard/SignIn.vue"
  import ServerList from "../components/dashboard/ServerList.vue"
  import ServerSettings from "../components/dashboard/ServerSettings.vue"
  import EntryEditor from "../components/lists/EntryEditor.vue"
  import ImportPage from "../components/lists/ImportPage.vue"
  import ListPage from "../components/lists/ListPage.vue"
  import { notFound } from "../router.js"
  import { site } from "../lib/site.js"
  import { account, loadAccount } from "../lib/account.js"

  const props = defineProps({ id: String, section: String, action: String, name: String, command: String })

  site.selected = "/dashboard"

  const route = useRoute()

  const loading = ref(!account.value)
  const failed = ref(false)

  const servers = computed(() => (account.value?.servers ?? []).toSorted((a, b) => a.name.localeCompare(b.name)))
  const personal = computed(() => ({ id: "personal", name: "Personal settings", icon: account.value?.user?.avatar }))
  const selected = computed(() => props.id === "personal" ? personal.value : servers.value.find(server => server.id === props.id && !server.invite))

  function isPage() {
    if (!props.section) return !props.action && !props.name && (!props.id || !!selected.value)
    if (!selected.value || props.command && props.action !== "import") return false
    if (!props.action) return !props.name
    return props.action === "new" || (props.action === "import" ? !props.name === !props.command : !!props.name)
  }

  async function load() {
    try {
      await loadAccount()
      failed.value = false
      if (account.value.user && !isPage()) return notFound(route)
    } catch (err) {
      console.error(err)
      failed.value = !account.value
    }
    loading.value = false
  }

  function refresh() {
    if (account.value?.user) load()
  }

  load()

  onMounted(() => addEventListener("focus", refresh))
  onBeforeUnmount(() => removeEventListener("focus", refresh))
</script>

<template>
  <Page :loading="loading">
    <SignIn v-if="!account?.user" :failed="failed" @retry="load" />
    <div v-else class="container">
      <template v-if="selected && isPage()">
        <ImportPage v-if="action === 'import' && !name" :target="selected" :page="section" />
        <EntryEditor v-else-if="action" :target="selected" :page="section" :action="action" :name="name" :command="command" />
        <ListPage v-else-if="section" :target="selected" :page="section" />
        <ServerSettings v-else :server="selected" />
      </template>
      <ServerList v-else-if="!id" :name="account.user.name" :personal="personal" :servers="servers" />
    </div>
  </Page>
</template>

<style lang="stylus" scoped>
  .container
    max-width: var(--content-width)
    margin: 0 auto
    padding: 20px 20px 80px
</style>
