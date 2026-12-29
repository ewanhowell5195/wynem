<script setup>
  import { useRoute } from "vue-router"
  import Icon from "../Icon.js"
  import Button from "../ui/Button.vue"
  import { signInUrl } from "../../lib/account.js"

  defineProps({ failed: Boolean })
  defineEmits(["retry"])

  const problems = {
    expired: "That sign-in expired. Please try again.",
    failed: "Couldn't sign you in. Please try again.",
    banned: "You are banned from using Wynem."
  }

  const route = useRoute()
  const problem = problems[route.query.signin]
</script>

<template>
  <div class="sign-in">
    <Icon name="wynem" />
    <h1>Wynem Dashboard</h1>
    <template v-if="failed">
      <p>The dashboard isn't available right now. Please try again later.</p>
      <Button @click="$emit('retry')">Try again</Button>
    </template>
    <template v-else>
      <p>Sign in with Discord to manage Wynem in your servers.</p>
      <p v-if="problem" class="problem">{{ problem }}</p>
      <Button class="discord" icon="discord" :href="signInUrl(route.path)">Sign in with Discord</Button>
    </template>
  </div>
</template>

<style lang="stylus" scoped>
  .sign-in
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
    font-size: 2.5rem
    text-shadow: -4px 4px 1px var(--color-text-shadow)

  .button
    margin-top: 16px

  .discord
    background-color: var(--dc-blurple)

    &:hover
      background-color: var(--dc-blurple-hover)

    :deep(svg)
      margin: 0 6px 0 -4px
      width: 22px
      height: 22px

  .problem
    color: var(--dc-required)

  @media only screen and (max-width: 768px)
    h1
      font-size: 2rem
</style>
