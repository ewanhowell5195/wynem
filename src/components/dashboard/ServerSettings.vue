<script setup>
  import ExportData from "./ExportData.vue"
  import PageHeading from "./PageHeading.vue"
  import SettingsForm from "../settings/SettingsForm.vue"

  defineProps({ server: Object })
</script>

<template>
  <div class="server-settings">
    <PageHeading :title="server.name" :server="server" back="/dashboard" back-name="Dashboard" />
    <SettingsForm :key="server.id" :target="server.id">
      <ExportData :target="server.id" />
    </SettingsForm>
  </div>
</template>

<style lang="stylus" scoped>
  .server-settings
    max-width: 800px
    margin: 0 auto
</style>
