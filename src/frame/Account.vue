<script setup>
  import { useRoute } from "vue-router"
  import Icon from "../components/Icon.js"
  import Avatar from "../kit/Avatar.vue"
  import Menu from "../kit/Menu.vue"
  import { user, loadAccount, signInUrl } from "../lib/account.js"
  import { leave, signOutFailed } from "./session.js"

  const route = useRoute()

  const items = [{ label: "Dashboard", to: "/dashboard" }, { label: "Sign out", keepOpen: true, run: leave }]
</script>

<template>
  <div class="account">
    <a v-if="!user" class="round" :href="signInUrl(route.path)" aria-label="Sign in with Discord" title="Sign in with Discord"><Icon name="person" /></a>
    <Menu v-else right :items="items">
      <template #trigger="{ toggle, open }"><button type="button" class="round signed-in" aria-haspopup="menu" :aria-expanded="open" :aria-label="user.name" :title="user.name" @click="toggle"><Avatar :src="user.avatar" :size="34" @error="loadAccount" /></button></template>
      <template v-if="signOutFailed" #end><p>Couldn't sign you out. Please try again.</p></template>
    </Menu>
  </div>
</template>

<style lang="stylus" scoped>
  .account
    display: flex

  .round
    display: flex
    align-items: center
    justify-content: center
    flex: none
    width: 34px
    height: 34px
    padding: 0
    border: none
    border-radius: 50%
    background-color: var(--nav-round)
    color: var(--nav-round-text)
    cursor: pointer
    user-select: none
    transition: background-color var(--ui-speed), color var(--ui-speed)

    &:hover
      background-color: var(--nav-round-hover)
      color: var(--nav-text-on)

    svg
      width: 18px
      height: 18px
      fill: currentColor

  .signed-in, .signed-in:hover
    background: none

  p
    margin: var(--ui-space-1) var(--ui-space-3) var(--ui-space-3)
    color: var(--ui-red-text)
    font: var(--ui-type-small)
</style>
