<script setup>
  import { ref } from "vue"
  import Icon from "./Icon.js"
  import Link from "./Link.vue"
  import { user, loadAccount, signOut, signInUrl } from "../lib/account.js"
  import { onClickOutside } from "../lib/outside.js"

  const container = ref()
  const open = ref(false)
  const failed = ref(false)

  onClickOutside(container, () => open.value = false)

  function toggle() {
    open.value = !open.value
    failed.value = false
  }

  async function leave() {
    try {
      await signOut()
      open.value = false
    } catch (err) {
      console.error(err)
      failed.value = true
    }
  }
</script>

<template>
  <div class="account" ref="container">
    <a v-if="!user" class="page-button" :href="signInUrl($route.path)" title="Sign in with Discord"><Icon name="person" /></a>
    <template v-else>
      <div class="page-button" :class="{ selected: open }" :title="user.name" @click="toggle">
        <img :src="user.avatar" width="28" height="28" :alt="user.name" @error="loadAccount">
      </div>
      <div v-if="open" class="menu">
        <Link class="item" to="/dashboard" @click="open = false">Dashboard</Link>
        <div class="item" @click="leave">Sign out</div>
        <div v-if="failed" class="problem">Couldn't sign you out. Please try again.</div>
      </div>
    </template>
  </div>
</template>

<style lang="stylus" scoped>
  .account
    display: flex
    justify-content: flex-end

  .page-button
    cursor: pointer

    img, svg
      border-radius: 50%

    svg
      width: 28px
      height: 28px
      padding: 4px
      box-sizing: border-box
      background-color: var(--color-grey)

  .menu
    position: fixed
    top: calc(var(--header-height) + 8px)
    width: 200px
    padding: 8px
    box-sizing: border-box
    background-color: var(--color-grey-light)
    border-radius: 10px
    box-shadow: 0 10px 20px var(--color-shadow)

  .item
    display: block
    padding: 8px
    text-decoration: none
    border-radius: 6px
    cursor: pointer
    user-select: none
    transition: background-color .15s

    &:hover
      background-color: var(--color-blue)

  .problem
    padding: 8px
    color: var(--dc-required)
</style>
