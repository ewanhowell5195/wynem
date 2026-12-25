<script setup>
  import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from "vue"
  import { useRoute } from "vue-router"
  import Page from "../components/Page.vue"
  import SignIn from "../components/dashboard/SignIn.vue"
  import DashboardLayout from "../components/dashboard/DashboardLayout.vue"
  import ServerList from "../components/dashboard/ServerList.vue"
  import ServerSettings from "../components/dashboard/ServerSettings.vue"
  import EntryEditor from "../components/lists/EntryEditor.vue"
  import ImportPage from "../components/lists/ImportPage.vue"
  import ListPage from "../components/lists/ListPage.vue"
  import { notFound } from "../router.js"
  import { site } from "../lib/site.js"
  import { account, loadAccount } from "../lib/account.js"
  import { analytics } from "../lib/utils.js"

  const props = defineProps({ id: String, section: String, action: String, name: String, command: String })

  site.selected = "/dashboard"

  const route = useRoute()

  const loading = ref(!account.value)
  const failed = ref(false)

  const servers = computed(() => (account.value?.servers ?? []).toSorted((a, b) => a.name.localeCompare(b.name)))
  const personal = computed(() => ({ id: "personal", name: "Personal settings", icon: account.value?.user?.avatar }))
  const targets = computed(() => [personal.value].concat(servers.value.filter(server => !server.invite)))
  const selected = computed(() => targets.value.find(target => target.id === props.id))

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
    } catch (err) {
      console.error(err)
      failed.value = !account.value
    }
    loading.value = false
  }

  function checkPage() {
    if (account.value?.user && !isPage()) notFound(route)
  }

  function refresh() {
    if (account.value?.user) load()
  }

  watch([() => site.view, account], checkPage, { immediate: true })
  watch(() => site.view, () => nextTick(analytics))

  load()

  onMounted(() => addEventListener("focus", refresh))
  onBeforeUnmount(() => removeEventListener("focus", refresh))
</script>

<template>
  <Page :loading="loading">
    <SignIn v-if="!account?.user" :failed="failed" @retry="load" />
    <DashboardLayout v-else-if="selected && isPage()" :target="selected" :targets="targets" :section="section" :action="action" :name="name">
      <ImportPage v-if="action === 'import' && !name" :key="`import ${site.view}`" :target="selected" :page="section" />
      <EntryEditor v-else-if="action" :key="`entry ${site.view}`" :target="selected" :page="section" :action="action" :name="name" :command="command" />
      <ListPage v-else-if="section" :key="`list ${site.view}`" :target="selected" :page="section" />
      <ServerSettings v-else :key="`settings ${site.view}`" :server="selected" />
    </DashboardLayout>
    <div v-else-if="!id" class="container">
      <ServerList :name="account.user.name" :personal="personal" :servers="servers" />
    </div>
  </Page>
</template>

<style lang="stylus" scoped>
  .page :deep(.page-body)
    overflow-x: clip

  .container
    max-width: var(--content-width)
    margin: 0 auto
    padding: 20px 20px 80px
    box-sizing: border-box

  @media only screen and (max-width: 768px)
    .container
      padding: 0 20px 60px
</style>
