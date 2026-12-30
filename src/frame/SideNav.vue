<script setup>
  import { ref, watch } from "vue"
  import Icon from "../components/Icon.js"
  import Link from "../components/Link.vue"

  const props = defineProps({ groups: Array, current: String, label: String })

  const nav = ref()

  const linkProps = ({ to }) => ({ to, class: { on: to === props.current }, "aria-current": to === props.current ? "page" : undefined })

  watch([() => props.current, () => props.groups, nav], () => nav.value?.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest" }), { flush: "post", immediate: true })
</script>

<template>
  <nav ref="nav" :aria-label="label">
    <template v-for="group in groups" :key="group.to">
      <Link class="link" v-bind="linkProps(group)"><Icon :name="group.icon" /><span>{{ group.name }}</span></Link>
      <div v-if="group.pages?.length" class="pages">
        <Link v-for="page in group.pages" :key="page.to" class="link page" :class="{ nested: page.nested }" v-bind="linkProps(page)"><span>{{ page.name }}</span></Link>
      </div>
    </template>
  </nav>
</template>

<style lang="stylus" scoped>
  nav
    display: flex
    flex-direction: column
    gap: 2px
    min-height: 0
    margin: -4px calc(var(--ui-space-3) * -1)
    padding: 4px var(--ui-space-3) var(--ui-space-6)
    overflow: hidden auto
    scrollbar-width: thin

    > *
      flex: none

  .link
    scroll-margin: var(--ui-space-4) 0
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

  .nested
    padding-left: var(--ui-space-6)
</style>
