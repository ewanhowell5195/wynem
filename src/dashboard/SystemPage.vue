<script setup>
  import { computed } from "vue"
  import { makeGroups } from "../lib/groups.js"
  import BotText from "./BotText.vue"
  import PageHeading from "./PageHeading.vue"
  import SettingList from "./settings/SettingList.vue"
  import UsedBy from "./UsedBy.vue"

  const props = defineProps({ target: Object, page: Object, back: String, backName: String })

  const groups = computed(() => makeGroups(props.page))
</script>

<template>
  <PageHeading :title="page.name" :back="back" :back-name="backName">
    <BotText :text="page.description" />
    <UsedBy v-if="page.commands" :commands="page.commands" />
  </PageHeading>
  <SettingList :target="target.id" :groups="groups" />
</template>
