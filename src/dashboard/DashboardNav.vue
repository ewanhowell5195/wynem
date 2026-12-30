<script setup>
  import { computed, watch } from "vue"
  import SideNav from "../frame/SideNav.vue"
  import { useSections } from "../lib/settings.js"
  import { pathTo } from "./paths.js"
  import ServerSwitcher from "./ServerSwitcher.vue"

  const props = defineProps({ target: Object, targets: Array, section: String })

  const { sections, load } = useSections(() => props.target.id)

  const linkTo = ({ id, name, icon }) => ({ name, icon, to: pathTo(props.target.id, id) })

  const groups = computed(() => sections.value?.categories.map(category => Object.assign(linkTo(category), { pages: category.pages.map(linkTo) })))

  watch(() => props.target.id, () => sections.value || load().catch(console.error), { immediate: true })
</script>

<template>
  <div class="dashboard-nav">
    <ServerSwitcher :target="target" :targets="targets" :section="section" />
    <SideNav :groups="groups" :current="pathTo(target.id, section)" label="Dashboard" />
  </div>
</template>

<style lang="stylus" scoped>
  .dashboard-nav
    display: flex
    flex-direction: column
    gap: var(--ui-space-4)
</style>
