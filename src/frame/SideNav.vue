<script setup>
  import { computed, ref, watch } from "vue"
  import Icon from "../components/Icon.js"
  import Link from "../components/Link.vue"

  const props = defineProps({ groups: Array, current: String, label: String })

  const nav = ref()
  const marker = ref({ row: 0 })

  const findRow = group => group.pages?.findIndex(page => page.to === props.current) ?? -1
  const row = computed(() => Math.max(-1, ...(props.groups ?? []).map(findRow)))

  const linkProps = ({ to }) => ({ to, class: { on: to === props.current }, "aria-current": to === props.current ? "page" : undefined })

  watch(row, (now, before) => marker.value = { row: now < 0 ? marker.value.row : now, slide: now >= 0 && before >= 0 }, { immediate: true })

  watch([() => props.current, () => props.groups, nav], () => nav.value?.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest" }), { flush: "post", immediate: true })
</script>

<template>
  <nav ref="nav" :aria-label="label">
    <template v-for="group in groups" :key="group.to">
      <Link class="link" v-bind="linkProps(group)"><Icon :name="group.icon" /><span>{{ group.name }}</span></Link>
      <div v-if="group.pages?.length" class="pages" :style="{ '--row': marker.row }">
        <i class="marker" :class="{ shown: findRow(group) >= 0, slide: marker.slide }"></i>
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
    margin: calc(var(--ui-space-1) * -1) calc(var(--ui-space-3) * -1)
    padding: var(--ui-space-1) var(--ui-space-3) var(--ui-space-6)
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
    --page-height: 32px
    position: relative
    display: flex
    flex-direction: column
    gap: 1px
    margin: 0 0 var(--ui-space-2) 20px
    padding-left: 9px
    border-left: 1px solid var(--ui-line-strong)

  .marker
    position: absolute
    top: 6px
    left: -2px
    width: 3px
    height: calc(var(--page-height) - 12px)
    border-radius: 2px
    background-color: var(--ui-blue)
    opacity: 0
    transform: translateY(calc(var(--row) * (var(--page-height) + 1px)))
    transition: opacity .2s

    &.shown
      opacity: 1

    &.slide
      transition: opacity .2s, transform .25s cubic-bezier(.3, 0, .2, 1)

  .page
    height: var(--page-height)
    min-height: 0
    color: var(--ui-text-muted)
    font: var(--ui-type-body)

  .nested
    padding-left: var(--ui-space-6)

  @media (prefers-reduced-motion: reduce)
    .marker.slide
      transition: none
</style>
