<script setup>
  import { computed, onBeforeUnmount, ref, shallowRef, watch } from "vue"
  import { useRoute } from "vue-router"
  import Swatch from "../colours/Swatch.vue"
  import { formatColour, formats, readColour, sortByHue, sorts } from "../colours/palette.js"
  import { unpackPalette } from "../colours/unpack.js"
  import LogoGrid from "../components/LogoGrid.vue"
  import Button from "../kit/Button.vue"
  import ChoiceBar from "../kit/ChoiceBar.vue"
  import Empty from "../kit/Empty.vue"
  import Failed from "../kit/Failed.vue"
  import IconButton from "../kit/IconButton.vue"
  import Loading from "../kit/Loading.vue"
  import { API } from "../lib/api.js"

  const step = 240

  const route = useRoute()

  const state = ref("loading")
  const colours = shallowRef([])
  const format = ref("hex")
  const sort = ref("brightness")
  const reversed = ref(false)
  const limit = ref(step)
  const copied = ref(false)
  let timer

  const sorted = computed(() => {
    const ordered = sort.value === "hue" ? sortByHue(colours.value) : colours.value
    return reversed.value ? ordered.toReversed() : ordered
  })
  const shown = computed(() => sorted.value.slice(0, limit.value))

  const count = number => number.toLocaleString("en")

  function show(palette) {
    colours.value = palette.map(readColour)
    state.value = "ready"
  }

  async function load() {
    const { c: packed, id } = route.query
    state.value = "loading"
    limit.value = step
    if (packed) {
      try {
        return show(unpackPalette(packed))
      } catch (error) {
        console.error(error)
        return state.value = "missing"
      }
    }
    if (!id) return state.value = "missing"
    try {
      const r = await fetch(`${API}/palette/${encodeURIComponent(id)}`)
      if (id !== route.query.id) return
      if (r.status === 404) return state.value = "missing"
      if (!r.ok) throw new Error(`/palette answered ${r.status}`)
      const palette = await r.json()
      if (id !== route.query.id) return
      show(palette.map(([hex]) => hex))
    } catch (error) {
      console.error(error)
      if (id === route.query.id) state.value = "failed"
    }
  }

  async function copyAll() {
    await navigator.clipboard.writeText(sorted.value.map(colour => formatColour(colour, format.value)).join("\n"))
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => copied.value = false, 1500)
  }

  watch(() => [route.query.c, route.query.id], load, { immediate: true })

  onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div class="colours">
    <header>
      <LogoGrid />
      <div class="frame-column">
        <h1 class="ui-headline">Colour palette</h1>
        <p v-if="state === 'ready'" class="ui-large">{{ count(colours.length) }} {{ colours.length === 1 ? "colour" : "colours" }}</p>
      </div>
    </header>
    <div class="frame-column body">
      <Loading v-if="state === 'loading'" />
      <Failed v-else-if="state === 'failed'" @retry="load">The palette could not be loaded.</Failed>
      <Empty v-else-if="state === 'missing'">
        <h2 class="ui-heading">This palette is not available</h2>
        <p>Large palettes are deleted after a day. You can make a new one with the palette command.</p>
        <Button to="/commands/palette">View the palette command</Button>
      </Empty>
      <template v-else>
        <div class="tools">
          <ChoiceBar v-model="format" :options="formats" label="Colour format" />
          <div class="sort">
            <span>Sort by</span>
            <ChoiceBar v-model="sort" :options="sorts" label="Sort by" />
            <IconButton icon="arrow_down" label="Reverse order" class="reverse" :class="{ reversed }" :aria-pressed="reversed" @click="reversed = !reversed" />
          </div>
          <Button secondary :icon="copied ? 'check-bold' : 'copy'" @click="copyAll">{{ copied ? "Copied" : "Copy all" }}</Button>
        </div>
        <div class="swatches" :class="{ wide: format !== 'hex' }">
          <Swatch v-for="(colour, i) in shown" :key="i" :colour="colour" :format="format" />
        </div>
        <div v-if="limit < colours.length" class="more">
          <p>Showing {{ count(limit) }} of {{ count(colours.length) }}</p>
          <Button secondary @click="limit += step">Show more</Button>
        </div>
      </template>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  header
    position: relative
    overflow: hidden
    padding: var(--ui-space-9) 0
    background: linear-gradient(180deg, var(--ui-blue-tint), transparent)
    text-align: center

    .frame-column
      position: relative

    h1
      margin: 0

    p
      margin: var(--ui-space-2) 0 0
      color: var(--ui-text-muted)

  .body
    padding-top: var(--ui-space-7)
    padding-bottom: var(--ui-space-10)

  .empty
    max-width: 560px
    margin: 0 auto

    h2
      margin: 0
      color: var(--ui-text)

    p
      margin: var(--ui-space-2) 0 var(--ui-space-5)
      text-wrap: balance

  .tools
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: var(--ui-space-3)
    margin-bottom: var(--ui-space-5)

    .button
      margin-left: auto

  .sort
    display: flex
    align-items: center
    gap: var(--ui-space-3)
    margin-left: var(--ui-space-3)
    color: var(--ui-text-muted)

  .reverse
    margin-left: calc(var(--ui-space-1) * -1)

    :deep(svg)
      transition: transform var(--ui-speed)

  .reversed :deep(svg)
    transform: rotate(180deg)

  .swatches
    display: grid
    grid-template-columns: repeat(auto-fit, minmax(132px, 1fr))
    gap: var(--ui-space-2)

    &.wide
      grid-template-columns: repeat(auto-fit, minmax(230px, 1fr))

  .more
    display: flex
    flex-direction: column
    align-items: center
    gap: var(--ui-space-3)
    margin-top: var(--ui-space-7)

    p
      margin: 0
      color: var(--ui-text-muted)

  @media (max-width: 767px)
    .swatches.wide
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr))

    .tools .button
      width: 100%
      margin: 0

    .sort
      margin: 0
</style>
