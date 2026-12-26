<script setup>
  import { computed, watch } from "vue"
  import Icon from "../Icon.js"
  import Link from "../Link.vue"
  import ServerSwitcher from "./ServerSwitcher.vue"
  import { findListField, useSections } from "../../lib/settings.js"
  import { groupEntries, listDetails, newPath } from "../../lib/lists.js"

  const props = defineProps({ target: Object, targets: Array, section: String, action: String, name: String })

  const { sections, load } = useSections(() => props.target.id)

  const root = computed(() => `/dashboard/${props.target.id}`)
  const groups = computed(() => Array.from(Map.groupBy(sections.value?.pages ?? [], page => page.category)).sort(([a], [b]) => a.localeCompare(b)).map(([name, pages]) => ({ name, pages: pages.map(describePage) })))
  const iconOf = (page, entry) => page.details.types.find(type => type.id === entry.type).icon
  const canAdd = ({ details }) => details.actions.includes("add") && details.entries.length < details.limit

  function describePage(page) {
    const { id, name, icon = "slash" } = page
    const list = findListField(page)
    if (list) return { id, name, icon, item: list.item, count: list.count, details: listDetails(props.target.id, id) }
    const items = page.systems.flatMap(system => system.fields).find(field => field.input === "items")
    return { id, name, icon, count: items?.value.length }
  }

  watch(() => props.target.id, () => sections.value || load().catch(console.error), { immediate: true })
</script>

<template>
  <div class="nav">
    <ServerSwitcher :target="target" :targets="targets" :section="section" />
    <nav aria-label="Dashboard">
      <Link class="link" :class="{ selected: !section }" :to="root"><Icon name="settings" /><span class="name">General</span></Link>
      <template v-for="group of groups" :key="group.name">
        <div class="group">{{ group.name }}</div>
        <template v-for="page of group.pages" :key="page.id">
          <Link class="link" :class="{ selected: section === page.id && !action }" :to="`${root}/${page.id}`"><Icon :name="page.icon" /><span class="name">{{ page.name }}</span><span v-if="page.count != null" class="count">{{ page.count }}</span></Link>
          <div v-if="section === page.id && page.details" class="entries">
            <template v-for="{ name: title, entries } of groupEntries(page.details.entries)" :key="title">
              <div v-if="title" class="entry-group">{{ title }}</div>
              <Link v-for="entry of entries" :key="entry.name" class="link entry-link" :class="{ selected: action === 'edit' && entry.name === name }" :to="`${root}/${page.id}/edit/${encodeURIComponent(entry.name)}`"><Icon :name="iconOf(page, entry)" /><span class="name">{{ entry.title }}</span></Link>
            </template>
            <Link v-if="canAdd(page)" class="link entry-link" :class="{ selected: action === 'new' }" :to="newPath(`${root}/${page.id}`, page.details)"><Icon name="add" /><span class="name">New {{ page.item }}</span></Link>
          </div>
        </template>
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
    padding: 10px 12px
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

  .group
    margin: 12px 12px 2px
    font-size: .85rem
    font-weight: 700
    color: var(--dc-text-faint)
    user-select: none

  .name
    flex: 1
    min-width: 0
    white-space: nowrap
    overflow: hidden
    text-overflow: ellipsis

  .count
    padding: 2px 8px
    border-radius: 10px
    background-color: rgba(0, 0, 0, .3)
    font-size: .8rem
    text-shadow: none

  .entries
    display: flex
    flex-direction: column
    gap: 2px
    margin: 0 0 8px 21px
    padding-left: 11px
    border-left: 2px solid var(--color-grey-lighter)

  .entry-group
    padding: 6px 10px 2px
    font-size: .8rem
    font-weight: 700
    color: var(--dc-text-faint)
    white-space: nowrap
    overflow: hidden
    text-overflow: ellipsis
    user-select: none

  .entry-link
    gap: 10px
    padding: 7px 10px
    font-size: .95rem
    font-weight: 400

    svg
      width: 16px
      height: 16px
</style>
