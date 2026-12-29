<script setup>
  import { ref, computed } from "vue"
  import Button from "../ui/Button.vue"
  import SearchBar from "../ui/SearchBar.vue"
  import ServerCard from "./ServerCard.vue"
  import { serverCount } from "../../lib/account.js"

  const props = defineProps({ name: String, personal: Object, servers: Array, loading: Boolean, failed: Boolean })
  defineEmits(["retry"])

  const search = ref("")

  const query = computed(() => search.value.toLowerCase().trim())
  const yours = computed(() => props.servers.filter(server => !server.invite))
  const placeholders = computed(() => props.loading && !props.failed && !query.value ? Math.max(serverCount.value - yours.value.length, 1) : 0)
  const groups = computed(() => [
    { name: "You", servers: [props.personal] },
    { name: "Your servers", servers: yours.value, placeholders: placeholders.value },
    { name: "Add Wynem to a server", servers: props.servers.filter(server => server.invite) }
  ].map(group => Object.assign(group, { servers: group.servers.filter(server => server.name.toLowerCase().includes(query.value)) })).filter(group => group.servers.length || group.placeholders))
</script>

<template>
  <div class="top">
    <h1>Welcome, {{ name }}!</h1>
    <SearchBar v-if="servers.length || loading" v-model="search" placeholder="Search servers..." />
  </div>
  <p>Change your personal settings, or select a server to manage. You'll see every server where you can change at least one of Wynem's settings.</p>
  <div v-for="group of groups" :key="group.name">
    <h2>{{ group.name }}</h2>
    <div class="servers">
      <ServerCard v-for="server of group.servers" :key="server.id" :server="server" />
      <div v-for="i of group.placeholders" :key="i" class="placeholder" />
    </div>
  </div>
  <div v-if="failed" class="failed">
    <p>Not all of your servers could be loaded. Please try again later.</p>
    <Button @click="$emit('retry')">Try again</Button>
  </div>
  <div v-else-if="!servers.length && !loading" class="no-results">There are no servers you can manage Wynem in</div>
  <div v-else-if="!groups.length" class="no-results">No servers matched your search</div>
</template>

<style lang="stylus" scoped>
  p
    margin-top: 0

  .top
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: 0 32px

    .search
      flex: 0 1 420px

  h1
    flex: 1 1 400px
    min-width: 0
    font-size: 2.5rem
    text-shadow: -4px 4px 1px var(--color-text-shadow)
    overflow-wrap: anywhere

  h2
    font-size: 1.5rem
    margin: 32px 0 12px
    text-shadow: -3px 3px 1px var(--color-text-shadow)

  .servers
    display: grid
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr))
    gap: 16px

  .placeholder
    height: 76px
    border-radius: 10px
    background-color: var(--color-grey-light)
    animation: pulse 1s infinite alternate

  .failed
    margin-top: 32px
    text-align: center

  @keyframes pulse
    from
      opacity: 1

    to
      opacity: .5

  .no-results
    text-align: center
    padding: 40px 0
    font-size: 1.4rem
    opacity: .75

  @media only screen and (max-width: 768px)
    h1
      flex-basis: 100%
      font-size: 2rem
      margin-bottom: 0

    .top .search
      flex-basis: 100%
      margin-bottom: 16px
</style>
