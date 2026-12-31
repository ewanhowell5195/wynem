<script setup>
  import { ref, computed } from "vue"
  import PageBanner from "../frame/PageBanner.vue"
  import Avatar from "../kit/Avatar.vue"
  import Button from "../kit/Button.vue"
  import Empty from "../kit/Empty.vue"
  import Notice from "../kit/Notice.vue"
  import TextInput from "../kit/TextInput.vue"
  import { serverCount } from "../lib/account.js"
  import { pathTo } from "./paths.js"
  import ServerCard from "./ServerCard.vue"
  import ServerTile from "./ServerTile.vue"

  const props = defineProps({ name: String, personal: Object, servers: Array, path: String, page: Object, loading: Boolean, failed: Boolean })
  defineEmits(["retry"])

  const search = ref("")

  const query = computed(() => search.value.toLowerCase().trim())
  const found = computed(() => props.servers.filter(server => server.name.toLowerCase().includes(query.value)))
  const yours = computed(() => found.value.filter(server => !server.invite))
  const others = computed(() => found.value.filter(server => server.invite))
  const placeholders = computed(() => props.loading && !props.failed && !query.value ? Math.max(serverCount.value - yours.value.length, 1) : 0)
</script>

<template>
  <div class="server-list">
    <PageBanner>
      <div class="intro">
        <Avatar :src="personal.icon" :size="80" />
        <div v-if="path" class="welcome">
          <h1 class="ui-headline">Choose a server</h1>
          <p class="ui-large">{{ page ? `The ${page.name} page` : "Your link" }} will open in the server you choose.</p>
        </div>
        <div v-else class="welcome">
          <h1 class="ui-headline">Welcome, {{ name }}!</h1>
          <p class="ui-large">Choose a server to manage, or change your personal settings.</p>
        </div>
        <Button v-if="!path || page?.scopes.includes('user')" icon="person" :to="pathTo(personal.id) + path">Personal settings</Button>
      </div>
    </PageBanner>
    <div class="frame-column">
      <section>
        <div class="top">
          <div>
            <h2 class="ui-title">Your servers</h2>
            <p>Every server where you can change at least one of Wynem's settings.</p>
          </div>
          <div v-if="servers.length || loading" class="search"><TextInput v-model="search" icon="search" placeholder="Search servers" aria-label="Search servers" clearable /></div>
        </div>
        <div v-if="yours.length || placeholders" class="tiles">
          <ServerTile v-for="server in yours" :key="server.id" :server="server" :path="path" />
          <div v-for="i in placeholders" :key="i" class="placeholder ui-level-2"></div>
        </div>
        <Empty v-else-if="query">{{ others.length ? "None of your servers matched your search." : "No servers matched your search." }}</Empty>
        <Empty v-else-if="!failed">There are no servers you can manage Wynem in.</Empty>
        <Notice v-if="failed" type="danger" class="problem" role="alert">Not all of your servers could be loaded. <Button small secondary @click="$emit('retry')">Try again</Button></Notice>
      </section>
      <section v-if="others.length">
        <h2 class="ui-title">Add Wynem to a server</h2>
        <div class="others">
          <ServerCard v-for="server in others" :key="server.id" :server="server" />
        </div>
      </section>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .server-list
    padding-bottom: var(--ui-section)

  .intro
    display: flex
    align-items: center
    gap: var(--ui-space-5) var(--ui-space-6)

  .welcome
    flex: 1
    min-width: 0

  h1, h2
    margin: 0
    overflow-wrap: anywhere

  p
    margin: var(--ui-space-2) 0 0
    color: var(--ui-text-muted)

  .welcome p
    color: var(--ui-text-soft)

  section + section
    margin-top: var(--ui-space-10)

  .top
    display: flex
    flex-wrap: wrap
    align-items: center
    justify-content: space-between
    gap: var(--ui-space-4) var(--ui-space-8)

  .search
    flex: 0 1 320px

  .tiles, .others
    display: grid
    gap: var(--ui-space-4)
    margin-top: var(--ui-space-5)

  .tiles
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr))

  .others
    grid-template-columns: repeat(auto-fill, minmax(unquote("min(100%, 260px)"), 1fr))

  .empty
    margin-top: var(--ui-space-5)

  .placeholder
    height: 180px
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-surface)
    animation: pulse 1s infinite alternate

  .problem
    align-items: center
    margin-top: var(--ui-space-5)

    .button
      margin-left: var(--ui-space-3)

  @keyframes pulse
    to
      opacity: .5

  @media (max-width: 767px)
    .server-list .page-banner
      padding: var(--ui-space-8) 0
      text-align: center

    .intro
      flex-direction: column

    .welcome p
      text-wrap: balance

    .search
      flex-basis: 100%

  @media (max-width: 599px)
    .tiles
      grid-template-columns: repeat(2, minmax(0, 1fr))
      gap: var(--ui-space-3)

    .others
      gap: var(--ui-space-3)

    .placeholder
      height: 148px
</style>
