<script setup>
  import { watch } from "vue"
  import Icon from "../Icon.js"
  import Link from "../Link.vue"
  import ServerSwitcher from "./ServerSwitcher.vue"
  import { useSections } from "../../lib/settings.js"

  const props = defineProps({ target: Object, targets: Array, section: String })

  const { sections, load } = useSections(() => props.target.id)

  watch(() => props.target.id, () => sections.value || load().catch(console.error), { immediate: true })
</script>

<template>
  <div class="nav">
    <ServerSwitcher :target="target" :targets="targets" :section="section" />
    <nav aria-label="Dashboard">
      <template v-for="category of sections?.categories" :key="category.id">
        <Link class="link" :class="{ selected: section === category.id }" :to="`/dashboard/${target.id}/${category.id}`"><Icon :name="category.icon" /><span class="name">{{ category.name }}</span></Link>
        <div v-if="category.pages.length" class="subpages">
          <Link v-for="page of category.pages" :key="page.id" class="link subpage" :class="{ selected: section === page.id }" :to="`/dashboard/${target.id}/${page.id}`"><span class="name">{{ page.name }}</span></Link>
        </div>
      </template>
    </nav>
  </div>
</template>

<style lang="stylus" scoped>
  .nav
    display: flex
    flex-direction: column
    gap: 16px
    padding: 16px
    min-height: 100%
    box-sizing: border-box

  nav
    display: flex
    flex-direction: column
    gap: 4px

  .link
    display: flex
    align-items: center
    gap: 12px
    padding: 8px 12px
    border-radius: 8px
    color: var(--dc-text-soft)
    font-weight: 700
    text-decoration: none
    user-select: none
    transition: background-color .15s

    &:hover
      background-color: var(--color-grey-light)
      color: var(--color-text-white)

    &.selected
      background-color: var(--color-blue)
      color: var(--color-text-white)
      text-shadow: var(--text-shadow)

    svg
      width: 20px
      height: 20px
      flex-shrink: 0
      fill: currentColor

  .subpages
    display: flex
    flex-direction: column
    gap: 2px
    margin: 0 0 6px 21px
    padding-left: 11px
    border-left: 2px solid var(--color-grey-lighter)

  .subpage
    padding: 6px 10px
    font-size: .95rem
    font-weight: 400

  .name
    flex: 1
    min-width: 0
    white-space: nowrap
    overflow: hidden
    text-overflow: ellipsis
</style>
