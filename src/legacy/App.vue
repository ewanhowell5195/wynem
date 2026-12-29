<script setup>
  import { ref, onMounted, onBeforeUnmount } from "vue"
  import { site } from "./lib/site.js"
  import { inviteBot } from "./lib/utils.js"
  import Link from "./components/Link.vue"
  import Icon from "./components/Icon.js"
  import AccountButton from "./components/AccountButton.vue"
  import "./style.styl"

  const sidebarActive = ref(false)
  const sidebar = ref()
  const sidebarButton = ref()
  const info = ref()
  const offline = ref(false)

  const isNarrow = () => innerWidth < 1330 + parseFloat(getComputedStyle(sidebar.value).width) * 2 + 200

  function onClick(e) {
    const target = e.target
    const inSidebar = sidebar.value.contains(target) && target !== sidebar.value
    const inButton = sidebarButton.value.contains(target)
    if (isNarrow() && (target.classList.contains("page-button") || target.parentElement?.closest(".page-button") && inSidebar || sidebarActive.value && !(target === sidebar.value || inSidebar) && !inButton)) {
      sidebarActive.value = false
    }
  }

  function onResize() {
    if (isNarrow() && sidebarActive.value) sidebarActive.value = false
  }

  async function loadInfo() {
    try {
      const data = await fetch("https://api.wynem.com/info").then(e => e.json())
      info.value = { ping: data.ping.toLocaleString("en"), servers: data.guilds.toLocaleString("en") }
    } catch {
      offline.value = true
    }
  }

  loadInfo()

  onMounted(() => {
    addEventListener("click", onClick)
    addEventListener("resize", onResize)
  })

  onBeforeUnmount(() => {
    removeEventListener("click", onClick)
    removeEventListener("resize", onResize)
  })
</script>

<template>
  <div id="header-container">
    <div id="header">
      <Link class="page-button logo" :class="{ selected: site.selected === '/' }" to="/">
        <img src="/assets/images/logo/logo.webp" width="40" height="40" alt="logo">
        <span></span>
      </Link>
      <Link class="page-button" :class="{ selected: site.selected === '/features' }" to="/features"><span>Features</span></Link>
      <Link class="page-button" :class="{ selected: site.selected === '/commands' }" to="/commands"><span>Commands</span></Link>
      <Link class="page-button" :class="{ selected: site.selected === '/dashboard' }" to="/dashboard"><span>Dashboard</span></Link>
      <div class="spacer"></div>
      <a class="page-button" href="https://invite.wynem.com/" target="_blank" @click="inviteBot"><span>Invite Wynem</span></a>
      <a class="page-button hide-narrow" href="https://discord.wynem.com/" target="_blank"><span>Discord Server</span></a>
      <AccountButton />
    </div>
    <div class="sidebar-button hamburger-container outside" :class="{ active: sidebarActive }" ref="sidebarButton" @click="sidebarActive = !sidebarActive">
      <div class="hamburger">
        <div class="hamburger-line"></div>
      </div>
    </div>
  </div>
  <div id="sidebar" :class="{ active: sidebarActive }" ref="sidebar">
    <Link class="page-button" :class="{ selected: site.selected === '/' }" to="/"><span>Home</span></Link>
    <div class="line"></div>
    <Link class="page-button" :class="{ selected: site.selected === '/features' }" to="/features"><span>Features</span></Link>
    <Link class="page-button" :class="{ selected: site.selected === '/commands' }" to="/commands"><span>Commands</span></Link>
    <Link class="page-button" :class="{ selected: site.selected === '/dashboard' }" to="/dashboard"><span>Dashboard</span></Link>
    <div class="line"></div>
    <a class="page-button" href="https://invite.wynem.com/" target="_blank" @click="inviteBot"><span>Invite Wynem</span></a>
    <a class="page-button" href="https://discord.wynem.com/" target="_blank"><span>Discord Server</span></a>
    <div class="line"></div>
    <a class="page-button" href="https://ewanhowell.com/" target="_blank"><span>Developer's Website</span></a>
    <div class="line"></div>
    <Link class="page-button" :class="{ selected: site.selected === '/cem' }" to="/cem"><span>Custom Entity Models</span></Link>
    <Link class="page-button" :class="{ selected: site.selected === '/cemanimation' }" to="/cemanimation"><span>CEM Animation Doc</span></Link>
    <div class="spacer"></div>
    <div class="line"></div>
    <div class="sidebar-link-icons">
      <a href="https://twitter.com/WynemBot" target="_blank"><Icon name="twitter" /></a>
    </div>
    <div class="line"></div>
    <div id="bot-info-extra">
      <template v-if="info">
        <div>Ping: <strong>{{ info.ping }} ms</strong></div>
        <div>Servers: <strong>{{ info.servers }}</strong></div>
      </template>
    </div>
    <div v-if="!offline" class="line"></div>
    <div id="bot-info">
      <div id="bot-info-image">
        <img src="/assets/images/logo/logo.webp" width="40" height="40" alt="logo">
        <div id="bot-info-status-icon" :class="{ offline }"></div>
      </div>
      <div id="bot-info-status">Status: <strong>{{ offline ? "Offline" : "Online" }}</strong></div>
    </div>
  </div>
  <div id="content">
    <RouterView v-slot="{ Component }">
      <component :is="Component" :key="site.page" />
    </RouterView>
  </div>
  <div id="footer-container">
    <div id="footer">
      <a class="page-button" href="https://twitter.com/WynemBot" target="_blank"><Icon name="twitter" /></a>
      <a class="page-button footer-desktop" href="https://ewanhowell.com/" target="_blank"><span>@ewanhowell5195</span></a>
      <div class="spacer"></div>
      <a class="page-button" href="https://ko-fi.com/ewanhowell" target="_blank"><span>Donate</span></a>
      <a class="page-button" href="mailto:contact@wynem.com" target="_blank"><span>Contact</span></a>
      <Link class="page-button" :class="{ selected: site.selected === '/privacy' }" to="/privacy"><span>Privacy</span></Link>
      <Link class="page-button" :class="{ selected: site.selected === '/terms' }" to="/terms"><span>Terms</span></Link>
    </div>
  </div>
</template>
