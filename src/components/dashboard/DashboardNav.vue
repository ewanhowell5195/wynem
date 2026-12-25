<script setup>
  import { computed, watch } from "vue"
  import Icon from "../Icon.js"
  import Link from "../Link.vue"
  import ServerSwitcher from "./ServerSwitcher.vue"
  import TypeIcon from "../lists/TypeIcon.vue"
  import { useCategories } from "../../lib/settings.js"
  import { listDetails } from "../../lib/lists.js"

  const props = defineProps({ target: Object, targets: Array, section: String, action: String, name: String })

  const { categories, load } = useCategories(() => props.target.id)

  const root = computed(() => `/dashboard/${props.target.id}`)
  const lists = computed(() => (categories.value ?? []).flatMap(category => category.systems).flatMap(system => system.fields.filter(field => field.input === "list").map(field => {
    const details = listDetails(props.target.id, field.page)
    return { page: field.page, name: system.name, item: field.item, count: details?.entries.length ?? field.count, limit: field.limit, details }
  })))
  const canAdd = ({ details }) => details.actions.includes("add") && details.entries.length < details.limit

  watch(() => props.target.id, () => categories.value || load().catch(console.error), { immediate: true })
</script>

<template>
  <div class="nav">
    <ServerSwitcher :target="target" :targets="targets" :section="section" />
    <nav aria-label="Dashboard">
      <Link class="link" :class="{ selected: !section }" :to="root"><Icon name="settings" /><span class="name">Settings</span></Link>
      <template v-for="list of lists" :key="list.page">
        <Link class="link" :class="{ selected: section === list.page && !action }" :to="`${root}/${list.page}`"><Icon name="slash" /><span class="name">{{ list.name }}</span><span class="count">{{ list.count }}</span></Link>
        <div v-if="section === list.page && list.details" class="entries">
          <Link v-for="entry of list.details.entries" :key="entry.name" class="link entry-link" :class="{ selected: action === 'edit' && entry.name === name }" :to="`${root}/${list.page}/edit/${encodeURIComponent(entry.name)}`"><TypeIcon :type="entry.type" /><span class="name">{{ entry.name }}</span></Link>
          <Link v-if="canAdd(list)" class="link entry-link" :class="{ selected: action === 'new' }" :to="`${root}/${list.page}/new`"><Icon name="add" /><span class="name">New {{ list.item }}</span></Link>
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

  .entry-link
    gap: 10px
    padding: 7px 10px
    font-size: .95rem
    font-weight: 400

    svg
      width: 16px
      height: 16px
</style>
