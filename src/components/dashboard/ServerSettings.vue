<script setup>
  import Icon from "../Icon.js"
  import Link from "../Link.vue"
  import ExportData from "./ExportData.vue"
  import ServerIcon from "./ServerIcon.vue"
  import SettingsForm from "../settings/SettingsForm.vue"

  defineProps({ server: Object })
</script>

<template>
  <div class="server-settings">
    <Link class="back" to="/dashboard"><Icon name="arrow_left" />Dashboard</Link>
    <div class="heading">
      <ServerIcon :server="server" large />
      <h1>{{ server.name }}</h1>
    </div>
    <SettingsForm v-if="server.id === 'personal'" :key="server.id" :target="server.id">
      <ExportData :target="server.id" />
    </SettingsForm>
    <template v-else>
      <p>There are no settings to manage here yet.</p>
      <ExportData :key="server.id" :target="server.id" />
    </template>
  </div>
</template>

<style lang="stylus" scoped>
  .server-settings
    max-width: 800px
    margin: 0 auto

  .back
    display: inline-flex
    align-items: center
    gap: 4px
    margin-top: 12px
    color: var(--dc-text-soft)
    text-decoration: none
    user-select: none

    &:hover
      color: var(--color-text-white)

    svg
      width: 20px
      height: 20px
      fill: currentColor

  .heading
    display: flex
    align-items: center
    gap: 20px
    margin-top: 16px

  h1
    margin: 0
    min-width: 0
    font-size: 2.5rem
    text-shadow: -4px 4px 1px var(--color-text-shadow)
    overflow-wrap: anywhere

  @media only screen and (max-width: 768px)
    h1
      font-size: 2rem
</style>
