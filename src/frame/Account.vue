<script setup>
  import { ref } from "vue"
  import { useRoute } from "vue-router"
  import Icon from "../components/Icon.js"
  import Link from "../components/Link.vue"
  import { user, loadAccount, signInUrl } from "../lib/account.js"
  import { onClickOutside } from "../lib/outside.js"
  import { leave, signOutFailed } from "./session.js"

  const route = useRoute()
  const root = ref()
  const open = ref(false)

  onClickOutside(root, () => open.value = false)

  async function signOut() {
    if (await leave()) open.value = false
  }
</script>

<template>
  <div class="account" ref="root">
    <a v-if="!user" class="round" :href="signInUrl(route.path)" aria-label="Sign in with Discord" title="Sign in with Discord"><Icon name="person" /></a>
    <template v-else>
      <button type="button" class="round signed-in" :aria-expanded="open" :aria-label="user.name" :title="user.name" @click="open = !open"><img :src="user.avatar" alt="" @error="loadAccount"></button>
      <div v-if="open" class="menu ui-level-3">
        <Link to="/dashboard" @click="open = false">Dashboard</Link>
        <button type="button" @click="signOut">Sign out</button>
        <p v-if="signOutFailed">Couldn't sign you out. Please try again.</p>
      </div>
    </template>
  </div>
</template>

<style lang="stylus" scoped>
  .account
    position: relative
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

    img
      width: 34px
      height: 34px
      border-radius: 50%

  .signed-in, .signed-in:hover
    background: none

  .menu
    position: absolute
    top: calc(100% + 8px)
    right: 0
    display: flex
    flex-direction: column
    min-width: 180px
    padding: var(--ui-space-2)
    border: 1px solid var(--ui-line-strong)
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-surface)
    box-shadow: var(--ui-shadow-raised)

    a, button
      display: flex
      align-items: center
      height: 36px
      padding: 0 var(--ui-space-3)
      border: none
      border-radius: var(--ui-radius)
      background: none
      color: var(--ui-text-soft)
      font: var(--ui-type-body)
      font-weight: 500
      text-decoration: none
      cursor: pointer
      user-select: none

      &:hover
        background-color: var(--ui-field)
        color: var(--ui-text)

    p
      margin: var(--ui-space-1) var(--ui-space-3) var(--ui-space-2)
      font: var(--ui-type-small)
      color: var(--ui-red-text)
</style>
