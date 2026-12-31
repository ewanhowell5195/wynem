<script setup>
  import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue"
  import { useRoute } from "vue-router"
  import SideNav from "./SideNav.vue"
  import SidebarLayout from "./SidebarLayout.vue"

  const props = defineProps({ title: String, pages: Array })

  const route = useRoute()
  const { path } = route

  const article = ref()
  const sections = ref([])
  const active = ref()
  let arriving = true
  let anchor

  const groups = computed(() => props.pages.map(page => page.name === props.title ? Object.assign({}, page, { to: path, pages: sections.value.map(({ id, name }) => ({ name, to: `${path}#${id}` })) }) : page))
  const current = computed(() => active.value ? `${path}#${active.value}` : path)
  const heading = computed(() => sections.value.find(({ id }) => id === active.value)?.name ?? props.title)

  const findSections = () => Array.from(article.value.querySelectorAll("section"))

  function updateActive() {
    const elements = findSections()
    const margin = parseFloat(getComputedStyle(elements[0]).scrollMarginTop)
    const maxScroll = document.documentElement.scrollHeight - innerHeight
    const topOf = element => element.getBoundingClientRect().top + scrollY
    const chosen = elements.find(element => `#${element.id}` === route.hash)
    if (arriving && chosen && Math.abs(Math.min(topOf(chosen) - margin, maxScroll) - scrollY) < 2) anchor = { element: chosen, scroll: scrollY }
    const third = Math.max(margin, innerHeight / 3)
    const end = maxScroll - 100
    const reach = Math.max(0, topOf(elements.at(-1)) - end - third)
    let line = scrollY + Math.min(third, margin + scrollY) + Math.min(reach, Math.max(0, scrollY - end + reach))
    if (anchor) {
      const limit = topOf(anchor.element) + 2 + Math.max(0, scrollY - anchor.scroll) * 2
      if (limit < line) line = limit
      else anchor = undefined
    }
    active.value = elements.findLast(element => topOf(element) <= line)?.id
  }

  function onScroll() {
    updateActive()
    arriving = false
  }

  function follow() {
    arriving = true
    anchor = undefined
    updateActive()
  }

  watch(() => route.hash, follow, { flush: "post" })

  onMounted(() => {
    sections.value = findSections().map(element => ({ id: element.id, name: element.dataset.name ?? element.querySelector("h2").textContent }))
    updateActive()
    addEventListener("scroll", onScroll, { passive: true })
    addEventListener("resize", updateActive)
  })

  onBeforeUnmount(() => {
    removeEventListener("scroll", onScroll)
    removeEventListener("resize", updateActive)
  })
</script>

<template>
  <SidebarLayout label="Contents">
    <template #nav><SideNav :groups="groups" :current="current" label="Contents" @click="follow" /></template>
    <template #bar><span>{{ heading }}</span></template>
    <article ref="article" class="article">
      <header>
        <slot name="above"></slot>
        <h1 class="ui-headline">{{ title }}</h1>
        <slot name="note"></slot>
      </header>
      <slot></slot>
    </article>
  </SidebarLayout>
</template>

<style lang="stylus" scoped>
  .article
    max-width: var(--frame-narrow)
    color: var(--ui-text-soft)
    font: var(--ui-type-large)
    overflow-wrap: anywhere

    :deep(p), :deep(ul)
      margin: var(--ui-space-4) 0 0

    :deep(section)
      scroll-margin-top: calc(var(--frame-nav) + var(--ui-space-7))
      margin-top: var(--ui-space-8)

    :deep(h2)
      margin: 0
      color: var(--ui-text)

    :deep(h3)
      margin: var(--ui-space-6) 0 0
      color: var(--ui-text)

      & + p
        margin-top: var(--ui-space-2)

    :deep(ul)
      padding-left: var(--ui-space-5)

    :deep(li)
      margin-top: var(--ui-space-2)

      &::marker
        color: var(--ui-text-faint)

    :deep(a)
      border-radius: var(--ui-radius-small)
      color: var(--ui-blue-text)

      &:focus-visible
        outline: none
        box-shadow: 0 0 0 3px var(--ui-blue-ring)

  header
    margin-bottom: var(--ui-space-6)

    h1
      margin: 0
      color: var(--ui-text)

    .article & :deep(p)
      margin: var(--ui-space-2) 0 0
      color: var(--ui-text-muted)
      font: var(--ui-type-body)

  @media (max-width: 1000px)
    .article :deep(section)
      scroll-margin-top: calc(var(--frame-nav) + 49px + var(--ui-space-5))
</style>
