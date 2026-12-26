<script setup>
  import { computed } from "vue"
  import PageHeading from "./PageHeading.vue"
  import BotText from "../settings/BotText.vue"
  import SettingList from "../settings/SettingList.vue"
  import UsedBy from "../settings/UsedBy.vue"
  import { makeGroups } from "../../lib/groups.js"

  const props = defineProps({ target: Object, page: Object, back: String, backName: String })

  const groups = computed(() => makeGroups(props.page))
</script>

<template>
  <div class="system-page">
    <PageHeading :title="page.name" :back="back" :back-name="backName">
      <BotText class="about" :text="page.description" />
      <UsedBy v-if="page.commands" :commands="page.commands" />
    </PageHeading>
    <SettingList :target="target.id" :groups="groups" />
  </div>
</template>

<style lang="stylus" scoped>
  .system-page
    display: contents

  .about
    margin-top: 4px
    color: var(--dc-text-muted)
</style>
