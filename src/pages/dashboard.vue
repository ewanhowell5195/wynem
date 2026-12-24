<script setup>
  import { ref, computed, onMounted, onBeforeUnmount } from "vue"
  import { useRoute } from "vue-router"
  import Page from "../components/Page.vue"
  import Link from "../components/Link.vue"
  import Icon from "../components/Icon.js"
  import { notFound } from "../router.js"
  import { site } from "../lib/site.js"
  import { inviteBot } from "../lib/utils.js"
  import { account, loadAccount, signInUrl } from "../lib/account.js"

  const props = defineProps({ id: String })

  site.selected = "/dashboard"

  const problems = {
    expired: "That sign-in expired. Please try again.",
    failed: "Couldn't sign you in. Please try again.",
    banned: "You are banned from using Wynem."
  }

  const route = useRoute()

  const loading = ref(!account.value)
  const problem = problems[route.query.signin]
  const failed = ref(false)
  const search = ref("")
  const searchInput = ref()

  const query = computed(() => search.value.toLowerCase().trim())
  const servers = computed(() => (account.value?.servers ?? []).toSorted((a, b) => a.name.localeCompare(b.name)))
  const personal = computed(() => ({ id: "personal", name: "Personal settings", icon: account.value?.user?.avatar }))
  const selected = computed(() => props.id === "personal" ? personal.value : servers.value.find(server => server.id === props.id && !server.invite))
  const groups = computed(() => [
    { name: "You", servers: [personal.value] },
    { name: "Your servers", servers: servers.value.filter(server => !server.invite) },
    { name: "Add Wynem to a server", servers: servers.value.filter(server => server.invite) }
  ].map(group => Object.assign(group, { servers: group.servers.filter(server => server.name.toLowerCase().includes(query.value)) })).filter(group => group.servers.length))

  const initials = name => name.split(/\s+/).map(word => Array.from(word)[0]).join("").slice(0, 3)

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
    <div v-if="!account?.user" id="welcome">
      <Icon name="wynem" />
      <h1>Wynem Dashboard</h1>
      <template v-if="failed">
        <p>The dashboard isn't available right now. Please try again later.</p>
        <div class="button" @click="load"><span>Try again</span></div>
      </template>
      <template v-else>
        <p>Sign in with Discord to manage Wynem in your servers.</p>
        <p v-if="problem" class="problem">{{ problem }}</p>
        <a class="button discord" :href="signInUrl(route.path)"><Icon name="discord" /><span>Sign in with Discord</span></a>
      </template>
    </div>
    <div v-else class="container">
      <template v-if="selected">
        <div id="selected">
          <img v-if="selected.icon" class="icon" :src="selected.icon" alt="">
          <div v-else class="icon">{{ initials(selected.name) }}</div>
          <h1>{{ selected.name }}</h1>
        </div>
        <p>There are no settings to manage here yet.</p>
        <Link class="button" to="/dashboard"><span>{{ id === "personal" ? "Back to dashboard" : "Change server" }}</span></Link>
      </template>
      <template v-else>
        <h1>Welcome, {{ account.user.name }}!</h1>
        <p>Change your personal settings, or select a server to manage. You can manage Wynem in any server where you have the Manage Server permission.</p>
        <div v-if="servers.length" id="search" @click="searchInput.focus()">
          <Icon name="search" />
          <input v-model="search" ref="searchInput" placeholder="Search servers...">
        </div>
        <div v-for="group of groups" class="group">
          <h2>{{ group.name }}</h2>
          <div class="servers">
            <component :is="server.invite ? 'a' : Link" v-for="server of group.servers" :key="server.id" class="server" v-bind="server.invite ? { href: server.invite, target: '_blank', onClick: inviteBot } : { to: `/dashboard/${server.id}` }">
              <img v-if="server.icon" class="icon" :src="server.icon" loading="lazy" alt="">
              <div v-else class="icon">{{ initials(server.name) }}</div>
              <div class="name">{{ server.name }}</div>
              <Icon :name="server.invite ? 'add' : 'arrow_right'" />
            </component>
          </div>
        </div>
        <div v-if="!servers.length" id="no-results">You don't have the Manage Server permission in any servers</div>
        <div v-else-if="!groups.length" id="no-results">No servers matched your search</div>
      </template>
    </div>
  </Page>
</template>

<style lang="stylus" scoped>
  @import "../styles/buttons.styl"

  .container
    max-width: var(--content-width)
    margin: 0 auto
    padding: 20px 20px 80px

  h1
    font-size: 2.5rem
    text-shadow: -4px 4px 1px var(--color-text-shadow)
    overflow-wrap: anywhere

  .discord
    background-color: var(--dc-blurple)

    svg
      margin: 0 6px 0 -4px
      width: 22px
      height: 22px

    &:hover
      background-color: var(--dc-blurple-hover)

  .problem
    color: var(--dc-required)

  #welcome
    min-height: calc(100vh - var(--header-height) * 2)
    display: flex
    flex-direction: column
    align-items: center
    justify-content: center
    text-align: center
    padding: 20px
    box-sizing: border-box

    > svg
      width: 160px
      height: 160px
      filter: drop-shadow(0 10px 5px #0008)

    h1
      margin: 0

    .button
      margin-top: 16px

  #search
    display: flex
    align-items: center
    background-color: var(--color-grey-light)
    border-radius: 10px
    margin-top: 20px
    padding: 4px 10px
    box-shadow: var(--box-shadow)
    cursor: text

    svg
      width: 32px
      height: 32px
      padding: 0 4px
      fill: var(--color-text-white)
      flex-shrink: 0

    input
      border: none
      outline: none
      background-color: transparent
      height: 40px
      width: 100%
      font-size: 1.2rem
      padding: 0

      &::placeholder
        color: var(--dc-text-faint)

  #no-results
    text-align: center
    padding: 40px 0
    font-size: 1.4rem
    opacity: .75

  .group h2
    font-size: 1.8rem
    margin: 32px 0 12px
    text-shadow: -3px 3px 1px var(--color-text-shadow)

  .servers
    display: grid
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr))
    gap: 16px

  .server
    display: flex
    align-items: center
    gap: 12px
    background-color: var(--color-grey-light)
    box-shadow: var(--box-shadow)
    padding: 12px
    color: var(--color-text-white)
    text-decoration: none
    border-radius: 10px
    user-select: none
    border: 2px solid transparent
    transition: border-color .15s, transform .15s

    &:hover
      border-color: var(--color-blue)
      transform: translateY(-3px)

    svg
      width: 24px
      height: 24px
      flex-shrink: 0
      fill: var(--color-text-white)
      opacity: .6

  .name
    flex: 1
    min-width: 0
    font-size: 1.2rem
    font-weight: 700
    text-shadow: var(--text-shadow)
    overflow: hidden
    overflow-wrap: anywhere
    display: -webkit-box
    -webkit-box-orient: vertical
    -webkit-line-clamp: 2

  .icon
    width: 48px
    height: 48px
    flex-shrink: 0
    border-radius: 10px
    background-color: var(--color-grey)
    display: flex
    align-items: center
    justify-content: center
    font-weight: 700
    overflow: hidden

  #selected
    display: flex
    align-items: center
    gap: 20px
    margin-top: 32px

    h1
      margin: 0
      min-width: 0

    .icon
      width: 80px
      height: 80px
      font-size: 1.6rem
      background-color: var(--color-grey-light)

  @media only screen and (max-width: 768px)
    h1
      font-size: 2rem
</style>
