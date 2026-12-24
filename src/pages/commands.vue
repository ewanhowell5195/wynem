<script setup>
  import { ref, computed } from "vue"
  import { useRoute } from "vue-router"
  import Page from "../components/Page.vue"
  import Link from "../components/Link.vue"
  import Icon from "../components/Icon.js"
  import MoreInfo from "../components/MoreInfo.vue"
  import DiscordEmbed from "../components/discord/DiscordEmbed.vue"
  import Markdown from "../components/discord/Markdown.vue"
  import { silentReplace } from "../router.js"
  import { site } from "../lib/site.js"
  import { loadCommands } from "../lib/commands.js"
  import { toTitleCase } from "../lib/titles.js"
  import { gtag } from "../lib/utils.js"

  const props = defineProps({ path: String })

  site.selected = "/commands"

  const route = useRoute()

  const loading = ref(true)
  const page = ref()
  const opened = ref(false)
  const query = ref("")
  const results = ref([])

  let commands, searchTimeout

  const prefixExample = {
    reply: {
      name: "Ewan",
      colour: "#D14949",
      image: "/assets/images/logo/ewan.webp",
      message: "<@Wynem>"
    },
    title: "Wynem",
    description: "My default prefix is `e!`\n\nUse `e!help` to view the commands that are available",
    thumbnail: "/assets/images/logo/logo.webp"
  }

  const spaced = name => name.replace(/-/g, " ")
  const readable = name => name.includes("-") ? toTitleCase(spaced(name)) : name
  const displayName = (id, command) => command.name ?? (page.value.type === "context" ? toTitleCase(spaced(id)) : id)

  const categoryName = computed(() => {
    const { category, path } = page.value
    const name = path[path.length - 1]
    return path.length === 1 && !category.commands ? `${toTitleCase(name)} Commands` : name
  })

  const formatting = computed(() => {
    const { command, id, type, path } = page.value
    if (type === "prefix") return `e!${id} ${command.arguments ?? ""}`
    if (type === "slash") return `/${path.slice(1).concat(id).join(" ")} ${command.arguments?.map(e => `${e.name}:${e.required ? "required" : "optional"}`).join(" ") ?? ""}`
  })

  const relatedCommands = computed(() => {
    const { command } = page.value
    return [
      ["Prefix Command", "prefix", command.prefixCommand],
      ["Slash Command", "slash", command.slashCommand],
      ["Context Command", "context", command.contextCommand]
    ].filter(e => e[2]).map(([text, type, path]) => ({ text, to: `/commands/${type}/${path}` }))
  })

  async function load() {
    commands = await loadCommands()
    const parts = props.path?.split("/") ?? []
    let category = commands
    const path = []
    while (category.categories?.[parts[path.length]]) {
      category = category.categories[parts[path.length]]
      path.push(parts[path.length])
    }
    const name = parts[path.length]
    const [id, command] = Object.entries(category.commands ?? {}).find(([id, command]) => id === name || command.aliases?.includes(name)) ?? []
    page.value = { category, path, id, command, type: path[0], base: `/commands/${path.map(e => `${e}/`).join("")}` }
    opened.value = !!command || path.length > 0 && (!category.categories || "commandview" in route.query)
    await silentReplace(`/commands/${path.concat(id ?? []).join("/")}`)
    loading.value = false
  }

  function findMatches(val) {
    const matches = []
    const queue = Object.entries(commands.categories).map(([name, category]) => [category, `/${name}`])
    while (queue.length) {
      const [category, path] = queue.shift()
      for (const [name, subcategory] of Object.entries(category.categories ?? {})) queue.push([subcategory, `${path}/${name}`])
      for (const [id, command] of Object.entries(category.commands ?? {})) {
        const commandPath = `${path}/${id}`
        if (spaced(id).includes(val) || path.includes(val)) matches.push({ key: id, name: readable(id), path: commandPath })
        for (const alias of command.aliases ?? []) {
          if (alias.includes(val)) matches.push({ key: alias, name: alias, command: id, path: commandPath })
        }
      }
    }
    matches.sort((a, b) => {
      a = a.key.toLowerCase()
      b = b.key.toLowerCase()
      const aStarts = a.startsWith(val) || val.startsWith(a)
      const bStarts = b.startsWith(val) || val.startsWith(b)
      return bStarts - aStarts || a.localeCompare(b)
    })
    const seen = new Set
    return matches.filter(match => !seen.has(match.path) && seen.add(match.path))
  }

  function onSearch() {
    clearTimeout(searchTimeout)
    const val = query.value.toLowerCase()
    results.value = val ? findMatches(val) : []
    if (!val) return
    searchTimeout = setTimeout(() => {
      gtag("event", "search", { "search_term": `Command: ${val}` })
    }, 1000)
  }

  function onPageClick(e) {
    if (!e.target.closest("#search") || e.target.closest(".search-result")) results.value = []
    else if (query.value) onSearch()
  }

  load()
</script>

<template>
  <Page :loading="loading" @click="onPageClick">
    <div class="container">
      <div id="categories-container" :class="{ closed: opened }">
        <div v-if="page" id="categories">
          <template v-if="page.path.length">
            <Link id="category-back" :to="`/commands/${page.path.slice(0, -1).join('/')}${page.path.length > 1 ? '/' : ''}`">
              <Icon name="arrow_left" />
              <span>Parent category</span>
            </Link>
            <a v-if="page.category.commands" class="mobile-only" @click="opened = true">View commands</a>
            <div v-if="page.category.categories" class="category-title subcategory-title">{{ page.path.length === 1 ? "Categories" : "Subcategories" }}</div>
          </template>
          <template v-else>
            <div class="category-title desktop-only">Commands</div>
            <div class="category-title mobile-only">Wynem Commands</div>
            <div class="mobile-only" style="margin-bottom: 10px">Please select a command type</div>
          </template>
          <Link v-for="(subcategory, name) in page.category.categories" :to="`${page.base}${name}`"><span>{{ spaced(name) }}</span></Link>
        </div>
        <div id="mobile-switch-left" @click="opened = false"><Icon name="arrow_left" /></div>
      </div>
      <div id="main" :class="{ opened }">
        <div id="breadcrumbs-container">
          <div id="breadcrumbs">
            <template v-if="page">
              <template v-if="page.command">
                <Link id="command-breadcrumb" :to="`${page.base}${page.id}`"><span>{{ page.id }}</span></Link>
                <Icon name="arrow_right" />
              </template>
              <template v-for="i of page.path.length">
                <Link :to="`/commands/${page.path.slice(0, page.path.length - i + 1).join('/')}`"><span>{{ page.path[page.path.length - i] }}</span></Link>
                <Icon name="arrow_right" />
              </template>
            </template>
            <Link to="/commands"><span>Wynem</span></Link>
          </div>
          <div id="search" @click="$event.currentTarget.querySelector('input').focus()">
            <Icon name="search" />
            <input v-model="query" placeholder="Search..." @input="onSearch">
            <div id="search-results">
              <Link v-for="result of results" class="search-result" :to="`/commands${result.path}`">
                <div class="name">{{ result.name }} <span v-if="result.command">({{ result.command }})</span></div>
                <div class="path">
                  <template v-for="(part, i) of result.path.split('/').slice(1)">
                    <Icon v-if="i" name="arrow_right" />
                    <span>{{ readable(part) }}</span>
                  </template>
                </div>
              </Link>
            </div>
          </div>
        </div>
        <div id="content">
          <div v-if="page?.command" id="command-info">
            <Link id="command-back" :to="`${page.base}?commandview`">
              <Icon name="arrow_left" />
              <span>Back to command list</span>
            </Link>
            <div class="title">{{ displayName(page.id, page.command) }}</div>
            <div v-for="section of [page.command.description].flat()" class="description">{{ section }}</div>
            <MoreInfo v-if="page.command.extra" :embeds="page.command.extra" />
            <div v-if="relatedCommands.length" class="button-row">
              <Link v-for="related of relatedCommands" :to="related.to"><span>{{ related.text }}</span></Link>
            </div>
            <template v-if="formatting">
              <div class="heading">Formatting</div>
              <div class="formatting">{{ formatting }}</div>
            </template>
            <template v-else>
              <div class="heading">How to use</div>
              <div>Right click on a <strong>{{ page.command.type ?? "message" }}</strong>, go to <strong>Apps</strong>, then select <strong>{{ toTitleCase(spaced(page.id)) }}</strong></div>
            </template>
            <template v-if="page.command.arguments && page.type !== 'prefix'">
              <div class="heading">Arguments</div>
              <template v-for="option of page.command.arguments">
                <div class="option-name">{{ option.name }} <span v-if="option.required" class="option-required">(required)</span></div>
                <div class="option-description">{{ option.description }}</div>
              </template>
            </template>
            <template v-if="page.command.permissions">
              <div class="heading">Restricted to</div>
              <ul>
                <li v-for="permission of page.command.permissions">{{ permission }}</li>
              </ul>
            </template>
            <template v-if="page.command.botPermissions">
              <div class="heading">Wynem needs these permissions</div>
              <ul>
                <li v-for="permission of page.command.botPermissions">{{ permission }}</li>
              </ul>
            </template>
            <div class="heading">Cooldown</div>
            <div>{{ page.command.cooldown?.toLocaleString("en") ?? 1 }} Second{{ (page.command.cooldown ?? 1) === 1 ? "" : "s" }}</div>
            <template v-if="page.command.aliases">
              <div class="heading">Aliases</div>
              <ul>
                <li v-for="alias of page.command.aliases">{{ alias }}</li>
              </ul>
            </template>
          </div>
          <template v-else-if="page">
            <div v-if="page.path.length" id="category-name">{{ categoryName }}</div>
            <template v-if="page.category.description || page.category.extra">
              <div id="category-description">
                <div v-for="section of [page.category.description ?? []].flat()" class="category-description">{{ section }}</div>
                <MoreInfo v-if="page.category.extra" :embeds="page.category.extra" />
              </div>
              <div id="category-heading">Commands</div>
            </template>
            <div v-if="page.category.commands" id="commands">
              <Link v-for="(command, id) in page.category.commands" :to="`${page.base}${id}`">
                <div class="command-name">{{ displayName(id, command) }}</div>
                <div class="command-description">{{ [command.description].flat()[0] }}</div>
              </Link>
            </div>
            <div v-else-if="page.path.length > 1">There are no commands in this category, please select a subcategory</div>
            <div v-else-if="!page.path.length" class="commands-home">
              <h1 id="category-name">Wynem Commands</h1>
              <p>You can use the commands in Wynem to make funny images, configure settings, advance the management of your server, and much more!</p>
              <p>There are many Wynem commands, so they are sorted into categories which you can find on the left side of the screen!</p>
            </div>
            <template v-else-if="page.type === 'prefix'">
              <div class="category-info">
                <p>Prefix commands are the original way to use bots on Discord.</p>
                <p>Simply start a message with the prefix <strong>e!</strong>, followed by the command name to run a prefix command.</p>
                <Markdown tag="p" text="You can also run a prefix command by pinging <@Wynem> instead of using a prefix. Example: <@Wynem> help" />
                <h2>Custom prefixes</h2>
                <p>The prefix that Wynem uses can be customised with the <Link to="/commands/prefix/bot/prefixes">prefix commands</Link>.</p>
                <Markdown tag="p" text="If you are unsure what prefix Wynem is set to use in the current server, you can ping <@Wynem>, and it will tell you the current prefix." />
              </div>
              <DiscordEmbed :data="prefixExample" outline />
            </template>
            <div v-else class="category-info">
              <p>Context commands are a way to run commands directly on a user or a message.</p>
              <p>To access context commands, right click on either a user or a message, and go to the <strong>Apps</strong> option.</p>
              <img src="/assets/images/misc/context.webp">
              <h2>Users</h2>
              <p>User context commands can be accessed by either right clicking the user in the sidebar, or their profile picture/name next to a message.</p>
              <h2>Messages</h2>
              <p>Message context commands can be accessed by right clicking on a message.</p>
            </div>
          </template>
        </div>
        <div id="mobile-switch-right" @click="opened = true"><Icon name="arrow_right" /></div>
      </div>
    </div>
  </Page>
</template>

<style lang="stylus" scoped>
  .page
    --sidebar-width: 192px

  .container
    max-width: var(--content-width)
    margin: 0 auto
    flex: 1
    display: flex
    min-height: calc(100vh - var(--header-height) * 2)

  :deep(.page-body)
    background-image: linear-gradient(to right, var(--color-grey-darker) 50%, var(--color-grey) 50%)

  #categories-container
    width: var(--sidebar-width)
    position: fixed
    top: var(--header-height)
    bottom: 0
    overflow-y: auto
    z-index: 2

  #categories
    display: flex
    flex-direction: column
    align-items: center
    gap: 10px
    padding-bottom: 10px
    margin-bottom: var(--header-height)

    a
      text-decoration: none
      color: var(--color-text-white)
      text-transform: capitalize
      width: calc(var(--sidebar-width) - 40px)
      height: 40px
      padding: 0 10px
      display: flex
      align-items: center
      transition: background-color .15s
      font-weight: 700
      text-shadow: var(--text-shadow)
      background-color: var(--color-grey-light)
      border-radius: 7.5px
      user-select: none
      cursor: pointer

      &:hover
        background-color: var(--color-blue)

      > *
        transition: transform .15s

      > span
        max-width: 100%
        text-overflow: ellipsis
        overflow: hidden

      &:active > *
        transform: translateY(2px)

      &#category-back
        height: 30px
        font-size: 0.9rem
        margin-top: 10px
        background-color: transparent
        text-transform: initial
        display: flex

        svg
          height: 20px
          width: 20px
          fill: white
          margin: 0 5px 0 -5px
          filter: drop-shadow(var(--text-shadow))

        span
          flex: 1
          text-align: center

        &:hover
          background-color: var(--color-grey-light)

        &:active > svg
          transform: translateY(3px)

  .category-title
    text-align: center
    padding: 20px 0
    font-size: 1.5rem
    font-weight: 700
    text-shadow: var(--text-shadow)

    &.subcategory-title
      font-size: 1.2rem

  #main
    margin-left: var(--sidebar-width)
    background-color: var(--color-grey)
    min-height: 100%
    flex: 1
    box-shadow: -5px 0 10px var(--color-box-shadow)
    position: relative
    z-index: 2

  .commands-home
    display: flex
    flex-direction: column
    align-items: center
    flex: 1
    text-align: center

    p
      max-width: 512px

  .category-info
    min-width: calc(100vw - var(--header-height) * 2)

    h2
      margin-top: 40px
      text-shadow: var(--text-shadow)

    img
      filter: drop-shadow(var(--box-shadow))
      max-width: 100%

  #breadcrumbs-container
    position: fixed
    height: var(--header-height)
    background-color: var(--color-grey-dark)
    width: calc(min(100%, var(--content-width)) - var(--sidebar-width))
    display: flex
    justify-content: space-between
    box-shadow: var(--box-shadow)
    z-index: 1

  #breadcrumbs::-webkit-scrollbar
    height: 4px

  #breadcrumbs::-webkit-scrollbar-thumb
    height: 4px

  #breadcrumbs
    display: flex
    align-items: center
    padding: 0 10px
    overflow-x: auto
    overflow-y: hidden
    max-width: calc(100% - 168px)
    direction: rtl;

    svg
      fill: var(--color-text-white)
      height: 20px
      width: 20px
      min-height: 20px
      min-width: 20px
      filter: drop-shadow(var(--text-shadow))

    a
      padding 0 10px
      height: var(--header-height)
      display: flex
      align-items: center
      color: var(--color-text-white)
      text-decoration: none
      font-weight: 700
      transition: background-color .15s
      text-shadow: var(--text-shadow)

      &:not(#command-breadcrumb)
        text-transform: capitalize

      &:hover
        background-color: var(--color-grey-light)

      > *
        transition: transform .15s

      &:active > *
        transform: translateY(3px)

  #search
    display: flex
    align-items: center
    background-color: var(--color-grey-light)
    width: 168px
    position: relative
    padding-right: 10px

    svg
      width: 32px
      height: 32px
      padding: 0 4px
      fill: var(--color-text-white)

    input
      position: absolute
      left: 40px
      border: none
      outline: none
      background-color: transparent
      height: 40px
      width: 128px
      font-size: 1.2rem
      padding: 0
      z-index: 1

      &::placeholder
        color: var(--color-grey-light)
        filter: brightness(2)

  #search-results
    position: absolute
    background-color: var(--color-grey-light)
    top: 100%
    right: 0
    min-width: @css{ min(100vw, 512px) }
    max-width: 100vw
    box-shadow: 0 0 25px var(--color-text-shadow)
    max-height: calc(min(100vh - var(--header-height) * 2, 512px))
    overflow-y: auto
    display: flex
    flex-direction: column
    z-index: -1

  .search-result
    text-decoration: none
    padding: 10px
    transition: background-color .15s
    text-shadow: var(--text-shadow)

    &:hover
      background-color: var(--color-blue)

    *
      color: var(--color-text-white) !important

    > .name
      font-size: 1.5rem
      font-weight: 700
      text-decoration: none !important

      > span
        opacity: 0.5
        filter: brightness(1.5)
        font-size: 1.2rem

    > .path
      padding-top: 2px
      opacity: 0.75

      :first-child
        text-transform: capitalize

      > svg
        width: 14px !important
        height: 14px !important
        filter: drop-shadow(-2px 2px 1px black)
        transform: translateY(2px)

  #content
    padding: calc(var(--header-height) + 20px) 20px 20px
    display: flex
    flex-direction: column
    gap: 20px

  #category-name
    font-weight: 700
    font-size: 3rem
    text-transform: capitalize
    text-shadow: -4px 4px 1px var(--color-text-shadow)

  #category-heading
    font-weight: 700
    font-size: 2rem
    text-shadow: -3px 3px 1px var(--color-text-shadow)

  #category-description
    display: flex
    flex-direction: column
    gap: 20px
    font-family: var(--font-code)

  .category-description
    white-space: pre-wrap
    padding: 20px
    background-color: var(--color-grey-dark)
    border-radius: 10px
    box-shadow: var(--box-shadow)

  #commands
    display: flex
    flex-direction: column
    gap: 20px

    > a
      background-color: var(--color-grey-light)
      box-shadow: var(--box-shadow)
      padding: 20px
      color: var(--color-text-white)
      text-decoration: none
      transition: background-color .15s
      border-radius: 10px

      &:hover
        background-color: var(--color-blue)

  .command-name
    font-size: 2rem
    font-weight: 700
    padding-bottom: 10px
    text-shadow: -3px 3px 1px var(--color-text-shadow)

  #command-info
    display: inline-flex
    flex-direction: column
    align-items: flex-start
    width: 100%

    > ul
      margin: 0

  #command-back
    height: 30px
    font-size: 0.9rem
    color: var(--color-text-white)
    text-decoration: none
    font-weight: 700
    display: flex
    align-items: center
    padding: 5px 10px
    background-color: var(--color-grey-light)
    box-shadow: var(--box-shadow)
    transition: background-color .15s
    text-shadow: var(--text-shadow)
    border-radius: 7.5px

    svg
      height: 20px
      width: 20px
      fill: white
      margin: 0 5px 0 -5px
      filter: drop-shadow(var(--text-shadow))

    > *
      transition: transform .15s

    &:hover
      background-color: var(--color-grey-lighter)

    &:active > *
      transform: translateY(3px)

  .title
    font-size: 2.75rem
    font-weight: 700
    margin: 30px 0 30px 30px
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

  .heading
    font-size: 1.5rem
    font-weight: 700
    margin: 20px 0 20px 15px
    position: relative
    text-shadow: -3px 3px 1px var(--color-text-shadow)

    &::before
      content: ""
      background-color: var(--color-grey-lighter)
      position: absolute
      top: 0
      bottom: 0
      left: -15px
      width: 5px
      border-radius: 5px

    + div
      margin-left: 20px

  .description
    width: calc(100% - 30px)
    background-color: var(--color-grey-dark)
    padding: 11px 15px
    margin-bottom: 20px
    box-shadow: var(--box-shadow)
    white-space: pre-wrap
    border-radius: 7.5px
    font-family: var(--font-code)

  .button-row
    display: flex
    gap: 10px
    margin-bottom: 20px

    a
      border-radius: 7.5px
      background-color: var(--color-grey-light)
      padding: 5px 20px
      height: 30px
      display: flex
      align-items: center
      color: var(--color-text-white)
      font-weight: 700
      text-decoration: none
      box-shadow: var(--box-shadow)
      text-shadow: var(--text-shadow)
      transition: background-color .15s

      &:hover
        background-color: var(--color-grey-lighter)

      & > *
        transition: transform .15s

      &:active > *
        transform: translateY(3px)

  .formatting
    font-family: var(--font-code)
    background-color: var(--color-grey-dark)
    padding: 2px 4px

  .option-name
    font-size: 1.1rem
    font-weight: 700
    margin-left: 20px

  .option-description
    padding: 2px 0 10px 30px

  .option-required
    opacity: 0.5
    font-size: 0.8rem

  #mobile-switch-left, #mobile-switch-right
    display: none

  .mobile-only
    display: none !important

  @media only screen and (max-width: 768px)
    .desktop-only
      display: none !important

    .mobile-only
      display: inherit !important

    #mobile-switch-left
      left: 0
      background-color: var(--color-grey-darker)

    #mobile-switch-right
      right: 0
      background-color: var(--color-grey)

    #mobile-switch-left, #mobile-switch-right
      transition: transform .75s, opacity .75s, filter .15s
      display: flex
      justify-content: center
      position: fixed
      width: var(--header-height)
      top: calc(var(--header-height) * 3)
      height: calc(100vh - var(--header-height) * 3)
      z-index: 1
      padding-top: 10px
      cursor: pointer

      &:hover, &:active
        filter: brightness(1.5)

      svg
        width: 30px
        height: 30px
        fill: white
        filter: drop-shadow(var(--text-shadow))

    :deep(.page-body)
      background-color: var(--color-grey-darker)
      background-image: initial

    #categories-container
      margin-top: calc(var(--header-height) * 2)
      width: calc(100vw - var(--header-height))
      transition: margin-left .75s

      &.closed
        margin-left: calc(-100vw + var(--header-height) * 2)

      &:not(.closed)
        #mobile-switch-left
          transform: translateX(calc(0px - var(--header-height)))
          opacity: 0

    #categories
      margin-bottom: calc(var(--header-height) * 2)

      > a
        display: flex
        justify-content: center
        border-radius: 10px
        padding: 5px
        width: 256px
        max-width: calc(100% - 40px)
        text-align: center

    #main
      margin-top: calc(var(--header-height) * 2)
      width: calc(100vw - var(--header-height))
      margin-left: calc(100vw - var(--header-height))
      transition: margin-left .75s
      min-width: calc(100vw - var(--header-height))

      &.opened
        margin-left: var(--header-height)

        #mobile-switch-right
          transform: translateX(var(--header-height))
          opacity: 0

      &:not(.opened) #commands
        overflow-y: hidden
        max-height: calc(100vh - var(--header-height) * 5)

    #content
      padding: 20px

    #breadcrumbs-container
      position: fixed
      top: calc(var(--header-height) * 2)
      left: 0
      width: 100vw
      z-index: 2

    #breadcrumbs
      max-width: 100vw

    #search
      position: fixed
      top: var(--header-height)
      left: 0
      width: 100%
      height: var(--header-height)

    #search-results
      left: 20px
      right: 30px
      top: var(--header-height)
      max-height: calc(min(512px, 100vh - var(--header-height) * 3))
      z-index: 500
      min-width: initial
      overflow-x: hidden

    .title
      font-size: 1.5rem
      font-weight: 700
      margin: 30px 0 30px 15px
      text-shadow: -3px 3px 1px var(--color-text-shadow)

      &::before
        left: -15px
        width: 5px

    .command-name
      font-size: 1.5rem
      text-shadow: var(--text-shadow)

    #commands > a
      width: calc(100vw - var(--header-height) - 80px)

    #category-name
      font-size: 2rem
</style>
