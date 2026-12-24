<script setup>
  import { ref, computed, onMounted, onBeforeUnmount } from "vue"
  import { useRoute } from "vue-router"
  import Page from "../components/Page.vue"
  import SignIn from "../components/dashboard/SignIn.vue"
  import ServerList from "../components/dashboard/ServerList.vue"
  import ServerSettings from "../components/dashboard/ServerSettings.vue"
  import { notFound } from "../router.js"
  import { site } from "../lib/site.js"
  import { account, loadAccount } from "../lib/account.js"

  const props = defineProps({ id: String })

  site.selected = "/dashboard"

  const route = useRoute()

  const loading = ref(!account.value)
  const failed = ref(false)

  const servers = computed(() => (account.value?.servers ?? []).toSorted((a, b) => a.name.localeCompare(b.name)))
  const personal = computed(() => ({ id: "personal", name: "Personal settings", icon: account.value?.user?.avatar }))
  const selected = computed(() => props.id === "personal" ? personal.value : servers.value.find(server => server.id === props.id && !server.invite))

  async function load() {
    try {
      await loadAccount()
      failed.value = false
      if (props.id && account.value.user && !selected.value) return notFound(route)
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
      <ServerSettings v-if="selected" :server="selected" />
      <ServerList v-else :name="account.user.name" :personal="personal" :servers="servers" />
    </div>
  </Page>
</template>

<style lang="stylus" scoped>
  .container
    max-width: var(--content-width)
    margin: 0 auto
    padding: 20px 20px 80px
</style>
