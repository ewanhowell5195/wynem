<script setup>
  import { ref, computed } from "vue"
  import SearchBar from "../ui/SearchBar.vue"
  import ServerCard from "./ServerCard.vue"

  const props = defineProps({ name: String, personal: Object, servers: Array })

  const search = ref("")

  const query = computed(() => search.value.toLowerCase().trim())
  const groups = computed(() => [
    { name: "You", servers: [props.personal] },
    { name: "Your servers", servers: props.servers.filter(server => !server.invite) },
    { name: "Add Wynem to a server", servers: props.servers.filter(server => server.invite) }
  ].map(group => Object.assign(group, { servers: group.servers.filter(server => server.name.toLowerCase().includes(query.value)) })).filter(group => group.servers.length))
</script>

<template>
  <h1>Welcome, {{ name }}!</h1>
  <p>Change your personal settings, or select a server to manage. You can manage Wynem in any server where you have the Manage Server permission.</p>
  <SearchBar v-if="servers.length" v-model="search" placeholder="Search servers..." />
  <div v-for="group of groups" :key="group.name">
    <h2>{{ group.name }}</h2>
    <div class="servers">
      <ServerCard v-for="server of group.servers" :key="server.id" :server="server" />
    </div>
  </div>
  <div v-if="!servers.length" class="no-results">You don't have the Manage Server permission in any servers</div>
  <div v-else-if="!groups.length" class="no-results">No servers matched your search</div>
</template>

<style lang="stylus" scoped>
  h1
    font-size: 2.5rem
    text-shadow: -4px 4px 1px var(--color-text-shadow)
    overflow-wrap: anywhere

  h2
    font-size: 1.8rem
    margin: 32px 0 12px
    text-shadow: -3px 3px 1px var(--color-text-shadow)

  .servers
    display: grid
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr))
    gap: 16px

  .no-results
    text-align: center
    padding: 40px 0
    font-size: 1.4rem
    opacity: .75

  @media only screen and (max-width: 768px)
    h1
      font-size: 2rem
</style>
