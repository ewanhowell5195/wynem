<script setup>
  import { ref, computed, watch, onMounted, onBeforeUnmount } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import DashboardLayout from "../dashboard/DashboardLayout.vue"
  import EntryEditor from "../dashboard/lists/EntryEditor.vue"
  import ImportPage from "../dashboard/lists/ImportPage.vue"
  import { pathTo, root } from "../dashboard/paths.js"
  import SectionPage from "../dashboard/SectionPage.vue"
  import ServerList from "../dashboard/ServerList.vue"
  import ServerNoAccess from "../dashboard/ServerNoAccess.vue"
  import SignIn from "../dashboard/SignIn.vue"
  import Loading from "../kit/Loading.vue"
  import { account, user, servers, serversLoaded, loadAccount, loadServers } from "../lib/account.js"
  import { findPage, loadPages } from "../lib/settings.js"
  import { notFound, view } from "../router.js"

  const props = defineProps({ id: String, section: String, action: String, name: String, command: String })

  const route = useRoute()
  const router = useRouter()

  const failed = ref(false)
  const serversFailed = ref(false)
  const pagesReady = ref(false)
  const pagesFailed = ref(false)

  const sorted = computed(() => servers.value.toSorted((a, b) => a.name.localeCompare(b.name)))
  const personal = computed(() => ({ id: "personal", name: "Personal settings", icon: account.value?.user?.avatar }))
  const targets = computed(() => [personal.value].concat(sorted.value.filter(server => !server.invite)))
  const selected = computed(() => targets.value.find(target => target.id === props.id))
  const waiting = computed(() => !!account.value?.user && !!props.id && !selected.value && !serversLoaded.value)
  const linked = computed(() => !props.id && !!props.section)
  const linkedPage = computed(() => findPage(props.section))
  const linkPath = computed(() => props.section ? route.path.slice((props.id ? pathTo(props.id) : root).length) : "")
  const loading = computed(() => !failed.value && !account.value || waiting.value && !serversFailed.value || !!account.value?.user && linked.value && !pagesReady.value && !pagesFailed.value)

  function isPage() {
    if (!props.section) return !props.action && !props.name
    if (props.command && props.action !== "import") return false
    if (!props.action) return !props.name
    return props.action === "new" || (props.action === "import" ? !props.name === !props.command : !!props.name)
  }

  async function getAccount() {
    failed.value = false
    try {
      await loadAccount()
    } catch (err) {
      console.error(err)
      failed.value = !account.value
    }
  }

  async function getServers() {
    serversFailed.value = false
    try {
      await loadServers(props.id)
    } catch (err) {
      console.error(err)
      serversFailed.value = !serversLoaded.value
    }
  }

  async function load() {
    const known = !!user.value
    if (known) getServers()
    await getAccount()
    if (!known && user.value) getServers()
  }

  function checkPage() {
    if (!account.value?.user || waiting.value) return
    if (!isPage() || linked.value && pagesReady.value && !linkedPage.value) return notFound(route)
    if (linked.value && linkedPage.value?.scopes.includes("server") === false) router.replace(pathTo("personal") + linkPath.value)
  }

  async function getPages() {
    if (!account.value?.user || !linked.value || pagesReady.value) return
    try {
      pagesReady.value = !!await loadPages()
    } catch (err) {
      console.error(err)
      pagesFailed.value = true
    }
  }

  function refresh() {
    if (account.value?.user) load()
  }

  watch([view, account, servers, serversLoaded, pagesReady], checkPage, { immediate: true })
  watch([account, linked], getPages, { immediate: true })

  load()

  onMounted(() => addEventListener("focus", refresh))
  onBeforeUnmount(() => removeEventListener("focus", refresh))
</script>

<template>
  <Loading v-if="loading" class="page-loading" />
  <SignIn v-else-if="!account?.user || waiting" :failed="failed || waiting" @retry="load" />
  <DashboardLayout v-else-if="selected && isPage()" :target="selected" :targets="targets" :section="section">
    <ImportPage v-if="action === 'import' && !name" :key="`import ${view}`" :target="selected" :page="section" />
    <EntryEditor v-else-if="action" :key="`entry ${view}`" :target="selected" :page="section" :action="action" :name="name" :command="command" />
    <SectionPage v-else :key="`section ${view}`" :target="selected" :page="section" />
  </DashboardLayout>
  <ServerNoAccess v-else-if="id && isPage()" :server="sorted.find(server => server.id === id)" :path="linkPath" />
  <ServerList v-else-if="!id" :path="linkPath" :page="linkedPage" :name="account.user.name" :personal="personal" :servers="sorted" :loading="!serversLoaded" :failed="serversFailed" @retry="getServers" />
</template>

<style lang="stylus" scoped>
  .page-loading
    min-height: calc(100vh - var(--frame-nav))
</style>
