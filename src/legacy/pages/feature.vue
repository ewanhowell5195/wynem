<script setup>
  import { ref, computed } from "vue"
  import { useRoute } from "vue-router"
  import Page from "../components/Page.vue"
  import Link from "../components/Link.vue"
  import Icon from "../components/Icon.js"
  import FeatureSection from "../components/FeatureSection.vue"
  import { notFound } from "../router.js"
  import { site } from "../lib/site.js"
  import { loadCommands, findCommand, findCategory } from "../lib/commands.js"
  import { toTitleCase } from "../lib/titles.js"
  import { fetchJSON } from "../lib/utils.js"

  const props = defineProps({ name: String })

  site.selected = "/features"

  const route = useRoute()
  const view = route.query.view?.split(",") ?? []

  const loading = ref(true)
  const feature = ref()
  const title = ref()
  const subtitle = ref()
  const commandLists = ref([])

  const storedType = localStorage.getItem("commandType")
  const selectedType = ref(storedType)
  const shownCommands = ref(["prefix", "slash"].includes(storedType) ? storedType : "prefix")

  const selectedList = computed(() => commandLists.value.find(list => list.type === selectedType.value) ?? commandLists.value[0])

  function selectType(type) {
    selectedType.value = shownCommands.value = type
    localStorage.setItem("commandType", type)
  }

  function findPath(tree, entry) {
    if (Array.isArray(entry)) return entry
    if (typeof entry === "string") return findCommand(tree, entry)
    return entry.path ?? (entry.type === "category" ? findCategory(tree, entry.name) : findCommand(tree, entry.name))
  }

  function parseCommand(type, tree, entry) {
    const path = findPath(tree, entry)
    if (!path) return
    const to = `/commands/${type}/${path.join("/")}`
    if (entry.type === "category") return { to, text: entry.text }
    const id = path[path.length - 1]
    const command = path.slice(0, -1).reduce((category, name) => category.categories[name], tree).commands[id]
    const names = {
      prefix: `e!${id}`,
      slash: `/${path.join(" ")}`,
      context: command.name ?? toTitleCase(id.replace(/-/g, " "))
    }
    return { to, text: "More info...", name: names[type], description: entry.description ?? [command.description].flat()[0] }
  }

  async function load() {
    const [data, features, commands] = await Promise.all([fetchJSON(`features/${props.name}`), fetchJSON("features"), loadCommands()])
    if (!data) return notFound(route)
    const info = features.find(e => e.id === props.name)
    title.value = info.name ?? toTitleCase(props.name.replace(/-/g, " "))
    subtitle.value = info.description
    document.title = `${title.value} - Wynem`
    commandLists.value = Object.entries(data.commands ?? {}).map(([type, entries]) => ({ type, commands: entries.map(entry => parseCommand(type, commands.categories[type], entry)).filter(e => e) }))
    feature.value = data
    loading.value = false
  }

  load()
</script>

<template>
  <Page :loading="loading">
    <div id="banner">
      <div class="container">
        <div id="banner-content">
          <div id="title">{{ title }}</div>
          <div id="subtitle">{{ subtitle }}</div>
        </div>
      </div>
      <div id="banner-image"></div>
    </div>
    <div id="feature-content" class="container" :class="`show-${shownCommands}`">
      <div id="content">
        <div id="description">
          <FeatureSection v-if="feature" :blocks="feature.description" :feature="name" :view="view" />
        </div>
      </div>
      <div id="sidebar" :class="{ tabless: commandLists.length === 1 }">
        <div v-if="commandLists.length > 1" id="command-tabs" class="tabs">
          <div v-for="list of commandLists" class="command-tab tab" :class="{ active: list === selectedList }" @click="selectType(list.type)"><span>{{ toTitleCase(list.type) }}</span></div>
        </div>
        <div id="commands">
          <div id="commands-title">Related Commands</div>
          <div id="command-lists">
            <div v-for="list of commandLists" :id="`command-list-${list.type}`" class="command-list" :class="{ selected: list === selectedList }">
              <template v-for="command of list.commands">
                <template v-if="command.name">
                  <h3>{{ command.name }}</h3>
                  <p v-html="command.description"></p>
                </template>
                <Link class="button secondary" :to="command.to">
                  <Icon name="open_internal" />
                  <span>{{ command.text }}</span>
                </Link>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Page>
</template>

<style lang="stylus" scoped>
  @import "../styles/buttons.styl"
  @import "../styles/tabs.styl"

  :deep(.page-body)
    display: flex
    flex-direction: column

  :deep(a)
    color: var(--color-blue-light)

  :deep(.link)
    color: var(--color-blue)

    &:hover
      text-decoration: underline

  :deep(code)
    font-family: consolas, monospace
    background-color: var(--color-grey-dark)
    padding: 0 4px

  #banner
    position: relative
    overflow: clip
    box-shadow: var(--box-shadow)

  .container
    width: @css { min(var(--content-width), 100vw) }
    margin: 0 auto

  #banner-content
    position: absolute
    z-index: 1

  #banner-image
    background-image: url("/assets/images/logo/wynem_banner.webp")
    background-position: 50% 50%
    background-size: cover
    height: 256px
    filter: blur(4px)

  #title
    font-size: 2.75rem
    font-weight: 700
    margin: 30px 0 30px 60px
    position: relative
    text-shadow: -5px 5px 1px var(--color-text-shadow)

    &::before
      content: ""
      background-color: var(--color-blue)
      position: absolute
      top: 0
      bottom: 0
      left: -30px
      width: 10px
      border-radius: 5px

  #subtitle
    margin: -20px 0 0 60px
    text-shadow: -3px 3px 1px var(--color-text-shadow)

  #feature-content
    display: flex

  #feature-content:not(.show-prefix) :deep(.command.prefix), #feature-content:not(.show-slash) :deep(.command.slash)
    display: none

  #content
    flex: 1
    padding: 20px 0 20px 20px
    display: flex
    gap: 40px
    flex-direction: column

  #sidebar
    margin: 20px 20px 20px
    display: flex
    flex-direction: column

    &.tabless
      margin: 20px
      border-radius: 10px

  #commands
    padding: 20px
    border-radius: 10px
    display: flex
    flex-direction: column
    gap: 16px
    align-items: center
    width: 300px
    background-color: var(--color-grey-light)
    z-index: 1
    position: relative
    flex: 1
    filter: drop-shadow(var(--box-shadow))

  #commands-title
    font-size: 1.75rem
    font-weight: 700
    text-align: center

  #command-tabs
    margin-top: 0

    .tab
      flex: 1

  #command-lists
    width: 100%

  .command-list
    display: none
    flex-direction: column
    gap: 16px

    a
      height: 20px

      &:not(:last-child)
        margin-bottom: 10px

    p
      margin: 0

    h3
      margin: 10px 0 0 15px
      position: relative
      text-shadow: -2px 2px 1px var(--color-text-shadow)

      &::before
        content: ""
        background-color: var(--color-blue)
        position: absolute
        top: 0
        bottom: 0
        left: -15px
        width: 5px
        border-radius: 5px

      + div
        margin-left: 20px

    &.selected
      display: flex

  @media only screen and (max-width: 768px)
    #feature-content
      flex-direction: column

    #content
      padding: 20px

    #commands
      width: initial
</style>
