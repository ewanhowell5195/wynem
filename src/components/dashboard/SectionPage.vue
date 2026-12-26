<script setup>
  import { ref, computed } from "vue"
  import PageHeading from "./PageHeading.vue"
  import SystemPage from "./SystemPage.vue"
  import ListPage from "../lists/ListPage.vue"
  import Button from "../ui/Button.vue"
  import { loadServers } from "../../lib/account.js"
  import { isListPage, useCategories } from "../../lib/settings.js"

  const props = defineProps({ target: Object, page: String })

  const { categories, load } = useCategories(props.target.id)

  const failed = ref(false)
  const system = computed(() => categories.value?.flatMap(category => category.systems).find(system => system.page === props.page && !isListPage(system)))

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

  if (!categories.value) open()
</script>

<template>
  <SystemPage v-if="system" :target="target" :system="system" />
  <ListPage v-else-if="categories" :target="target" :page="page" />
  <div v-else>
    <PageHeading :back="`/dashboard/${target.id}`" :back-name="target.name" />
    <div v-if="failed" class="failed">
      <p>This page couldn't be loaded. Please try again later.</p>
      <Button @click="open">Try again</Button>
    </div>
  </div>
</template>
