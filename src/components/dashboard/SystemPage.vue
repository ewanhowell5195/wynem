<script setup>
  import PageHeading from "./PageHeading.vue"
  import BotText from "../settings/BotText.vue"
  import SystemSections from "../settings/SystemSections.vue"
  import UsedBy from "../settings/UsedBy.vue"

  defineProps({ target: Object, page: Object })
</script>

<template>
  <div class="system-page">
    <PageHeading :title="page.name" :back="`/dashboard/${target.id}`" :back-name="target.name">
      <BotText class="about" :text="page.description" />
      <UsedBy v-if="page.commands" :commands="page.commands" />
    </PageHeading>
    <SystemSections :target="target.id" :page="page.name" :systems="page.systems" />
  </div>
</template>

<style lang="stylus" scoped>
  .system-page
    display: contents

  .about
    margin-top: 4px
    color: var(--dc-text-muted)
</style>
