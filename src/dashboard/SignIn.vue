<script setup>
  import { useRoute } from "vue-router"
  import Icon from "../components/Icon.js"
  import LogoGrid from "../components/LogoGrid.vue"
  import Button from "../kit/Button.vue"
  import Notice from "../kit/Notice.vue"
  import { signInUrl } from "../lib/account.js"

  defineProps({ failed: Boolean })
  defineEmits(["retry"])

  const problems = {
    expired: "That sign-in expired. Please try again.",
    failed: "Wynem could not sign you in. Please try again.",
    banned: "You are banned from using Wynem."
  }

  const route = useRoute()
  const problem = problems[route.query.signin]
</script>

<template>
  <div class="sign-in">
    <LogoGrid />
    <div class="box ui-level-2">
      <Icon name="wynem-trimmed" />
      <h1 class="ui-headline">Wynem dashboard</h1>
      <template v-if="failed">
        <p>The dashboard is not available right now. Please try again later.</p>
        <Button @click="$emit('retry')">Try again</Button>
      </template>
      <template v-else>
        <p>Set up Wynem in your servers, and change your personal settings.</p>
        <Notice v-if="problem" type="danger" role="alert">{{ problem }}</Notice>
        <Button icon="discord" :href="signInUrl(route.path)">Sign in with Discord</Button>
        <small>Signing in lets Wynem see your Discord profile and which servers you are in.</small>
      </template>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .sign-in
    position: relative
    display: flex
    align-items: center
    justify-content: center
    min-height: calc(100vh - var(--frame-nav))
    padding: var(--ui-space-8) var(--ui-space-4)
    overflow: hidden
    background: linear-gradient(180deg, var(--ui-blue-tint), transparent)

  .box
    position: relative
    display: flex
    flex-direction: column
    align-items: center
    width: 100%
    max-width: 440px
    padding: var(--ui-space-8) var(--ui-space-7)
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-surface)
    box-shadow: 0 16px 48px rgba(0, 0, 0, .4)
    text-align: center
    text-wrap: balance

    > svg
      width: 88px
      height: 88px
      margin-bottom: var(--ui-space-6)
      filter: drop-shadow(0 6px 4px rgba(0, 0, 0, .5))

  h1, p
    margin: 0

  p
    margin-top: var(--ui-space-3)
    color: var(--ui-text-soft)

  .notice
    margin-top: var(--ui-space-5)
    text-align: left

  .button
    width: 100%
    margin-top: var(--ui-space-6)

  small
    margin-top: var(--ui-space-4)
    color: var(--ui-text-muted)
    font: var(--ui-type-small)
</style>
