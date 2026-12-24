<script setup>
  import { ref, reactive, computed } from "vue"
  import { useRoute } from "vue-router"
  import Page from "../components/Page.vue"
  import { site } from "../lib/site.js"

  site.selected = null

  const route = useRoute()

  const message = ref("Loading...")
  const palette = ref([])
  const limit = ref(128)
  const copied = reactive({})
  const copier = ref()

  const shown = computed(() => palette.value.slice(0, limit.value))

  async function load() {
    const r = await fetch(`https://api.wynem.com/palette/${route.query.id}`)
    if (r.status !== 200) {
      message.value = "Palette not found. It probably timed out."
      return
    }
    palette.value = await r.json()
    message.value = null
  }

  function copy(colour, i) {
    copier.value.value = colour
    copier.value.select()
    document.execCommand("Copy")
    copier.value.blur()
    copied[i] = true
    setTimeout(() => copied[i] = false, 1000)
  }

  load()
</script>

<template>
  <Page>
    <input id="text-copier" ref="copier">
    <div class="container">
      <div id="color-container">
        <p v-if="message">{{ message }}</p>
        <div v-for="([colour], i) of shown" class="colour" @click="copy(colour, i)">
          <div class="hex" :style="{ backgroundColor: colour }">
            <div class="text">{{ copied[i] ? "copied..." : colour }}</div>
          </div>
        </div>
      </div>
      <div v-if="limit < palette.length" id="load-more" @click="limit += 128">
        <div class="button"><span>Load more…</span></div>
      </div>
    </div>
  </Page>
</template>

<style lang="stylus" scoped>
  @import "../styles/buttons.styl"

  .container
    max-width: var(--content-width)
    margin: 0 auto
    flex: 1

  #color-container
    display: flex
    flex-wrap: wrap
    justify-content: center

  .colour
    min-width: 128px
    height: 128px
    flex: 1
    background-image: url("/assets/images/misc/transparent.webp")
    background-attachment: fixed
    cursor: pointer

    &:hover
      .hex
        border-color: var(--color-blue) !important

      .text
        opacity: 1

  .hex
    height: 100%
    display: flex
    justify-content: center
    align-items: center
    box-sizing: border-box
    border: 4px solid transparent
    transition: border .15s

  .text
    opacity: 0
    text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.8), 0px 0px 2px rgba(0, 0, 0, 1)
    user-select: none

  #text-copier
    position: fixed
    top: -100vh

  #load-more
    justify-content: center
    padding: 40px
    display: flex

  @media only screen and (max-width: 768px)
    .text
      opacity: 1
</style>
