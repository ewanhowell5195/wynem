<script setup>
  import { ref, computed } from "vue"
  import PageHeading from "./PageHeading.vue"
  import SystemPage from "./SystemPage.vue"
  import ListPage from "../lists/ListPage.vue"
  import Button from "../ui/Button.vue"
  import { loadServers } from "../../lib/account.js"
  import { findListField, useSections } from "../../lib/settings.js"

  const props = defineProps({ target: Object, page: String })

  const { sections, load } = useSections(props.target.id)

  const failed = ref(false)
  const found = computed(() => sections.value?.pages.find(page => page.id === props.page))

  async function open() {
    failed.value = false
    try {
      await load()
    } catch (err) {
      if (err.status === 404) return loadServers()
      console.error(err)
      failed.value = true
    }
  }

  if (!sections.value) open()
</script>

<template>
  <SystemPage v-if="found && !findListField(found)" :target="target" :page="found" />
  <ListPage v-else-if="sections" :target="target" :page="page" :section="found" />
  <div v-else>
    <PageHeading :back="`/dashboard/${target.id}`" :back-name="target.name" />
    <div v-if="failed" class="failed">
      <p>This page couldn't be loaded. Please try again later.</p>
      <Button @click="open">Try again</Button>
    </div>
  </div>
</template>
