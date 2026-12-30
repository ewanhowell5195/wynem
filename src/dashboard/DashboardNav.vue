<script setup>
  import { ref, watch } from "vue"
  import Icon from "../components/Icon.js"
  import Link from "../components/Link.vue"
  import { useSections } from "../lib/settings.js"
  import { pathTo } from "./paths.js"
  import ServerSwitcher from "./ServerSwitcher.vue"

  const props = defineProps({ target: Object, targets: Array, section: String })

  const nav = ref()

  const { sections, load } = useSections(() => props.target.id)

  watch(() => props.target.id, () => sections.value || load().catch(console.error), { immediate: true })
  watch([() => props.section, sections, nav], () => nav.value?.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest" }), { flush: "post", immediate: true })
</script>

<template>
  <div class="dashboard-nav">
    <ServerSwitcher :target="target" :targets="targets" :section="section" />
    <nav ref="nav" aria-label="Dashboard">
      <template v-for="category in sections?.categories" :key="category.id">
        <Link class="link" :class="{ on: section === category.id }" :aria-current="section === category.id ? 'page' : undefined" :to="pathTo(target.id, category.id)"><Icon :name="category.icon" /><span>{{ category.name }}</span></Link>
        <div v-if="category.pages.length" class="pages">
          <Link v-for="page in category.pages" :key="page.id" class="link page" :class="{ on: section === page.id }" :aria-current="section === page.id ? 'page' : undefined" :to="pathTo(target.id, page.id)"><span>{{ page.name }}</span></Link>
        </div>
      </template>
    </nav>
  </div>
</template>

<style lang="stylus" scoped>
  .dashboard-nav
    display: flex
    flex-direction: column
    gap: var(--ui-space-4)

  nav
    display: flex
    flex-direction: column
    gap: 2px

  .link
    scroll-margin: var(--ui-space-6) 0
    display: flex
    align-items: center
    gap: var(--ui-space-3)
    min-height: 36px
    padding: 0 var(--ui-space-3)
    border-radius: var(--ui-radius)
    color: var(--ui-text-soft)
    font: var(--ui-type-strong)
    text-decoration: none
    user-select: none
    transition: background-color var(--ui-speed), color var(--ui-speed)

    &:hover, &.on
      background-color: var(--ui-field)
      color: var(--ui-text)

    &.on svg
      fill: var(--ui-blue-text)

    &:focus-visible
      outline: none
      box-shadow: 0 0 0 3px var(--ui-blue-ring)

    svg
      flex: none
      width: 18px
      height: 18px
      fill: currentColor

  span
    min-width: 0
    overflow: hidden
    text-overflow: ellipsis
    white-space: nowrap

  .pages
    display: flex
    flex-direction: column
    gap: 1px
    margin: 0 0 var(--ui-space-2) 20px
    padding-left: 9px
    border-left: 1px solid var(--ui-line-strong)

  .page
    min-height: 32px
    color: var(--ui-text-muted)
    font: var(--ui-type-body)
</style>
