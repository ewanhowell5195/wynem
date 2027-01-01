import { nextTick, ref } from "vue"
import { START_LOCATION, createMemoryHistory, createRouter, createWebHistory } from "vue-router"
import { features, loadFeature, pathToFeature } from "./features/features.js"
import { guides, loadGuide, pathToGuide } from "./guides/guides.js"
import { homeTitle } from "./frame/links.js"
import { crossfade, crossfaded } from "./lib/crossfade.js"
import { withSlash } from "./lib/paths.js"
import { analytics } from "./lib/visits.js"

function homeRedirect(query) {
  if (query.commands) return { path: `/commands/${query.commands}/${query.command ?? ""}` }
  if ("features" in query) return { path: "/features" }
  if ("privacy" in query) return { path: "/privacy" }
  if (query.cem) return { path: "/cem/", query: { entity: query.cem } }
  if ("cem" in query) return { path: "/cem" }
  if ("cem_animation_doc" in query) return { path: "/cemanimation" }
}

const contentPages = (entries, pathTo, load) => entries.map(entry => ({ path: pathTo(entry.id), component: () => load(entry), meta: { title: `${entry.name} - Wynem`, frame: true } }))

const pages = [
  {
    path: "/",
    component: () => import("./pages/home.vue"),
    meta: { title: homeTitle, frame: true },
    beforeEnter(to) {
      const redirect = homeRedirect(to.query)
      if (redirect) return Object.assign(redirect, { replace: true })
    }
  },
  {
    path: "/dashboard/:id([0-9]+|personal)?/:section([\\w-]+)?/:action(new|edit|import|duplicate)?/:name?/:command?",
    component: () => import("./pages/dashboard.vue"),
    props: true,
    meta: { title: "Dashboard - Wynem", frame: true }
  },
  {
    path: "/commands/:path(.*)?",
    component: () => import("./pages/commands.vue"),
    props: true,
    meta: { title: "Commands - Wynem", frame: true, find: to => import("./commands/route.js").then(({ findRoute }) => findRoute(to)) }
  },
  {
    path: "/colours",
    component: () => import("./pages/colours.vue"),
    meta: { title: "Colours - Wynem", frame: true }
  },
  {
    path: "/contact",
    component: () => import("./pages/contact.vue"),
    meta: { title: "Contact - Wynem", frame: true }
  },
  {
    path: "/privacy",
    component: () => import("./pages/privacy.vue"),
    meta: { title: "Privacy Policy - Wynem", frame: true }
  },
  {
    path: "/terms",
    component: () => import("./pages/terms.vue"),
    meta: { title: "Terms of Service - Wynem", frame: true }
  },
  {
    path: "/features",
    component: () => import("./pages/features.vue"),
    meta: { title: "Features - Wynem", frame: true }
  },
  {
    path: "/guides",
    component: () => import("./pages/guides.vue"),
    meta: { title: "Guides - Wynem", frame: true }
  },
  {
    path: "/embed/chat",
    component: () => import("./pages/embed/chat.vue"),
    meta: { title: "Chat - Wynem" }
  }
].concat(contentPages(features, pathToFeature, loadFeature), contentPages(guides, pathToGuide, loadGuide))

const kit = import.meta.env.DEV ? [
  { path: "/kit", component: () => import("./pages/kit/index.vue"), meta: { title: "UI kit - Wynem" } },
  { path: "/kit/discord", component: () => import("./pages/kit/discord.vue"), meta: { title: "Discord components - Wynem" } }
] : []

// keep in sync with public/_redirects
const moved = [["/cem", "https://ewanhowell.com/cem/"], ["/cemanimation", "https://ewanhowell.com/cem/animation/"]].map(([path, url]) => ({
  path,
  component: { render: () => null },
  beforeEnter(to) {
    location.replace(url + to.fullPath.slice(to.path.length))
    return false
  }
}))

function scrollTarget(to, from) {
  const element = to.hash && document.getElementById(to.hash.slice(1))
  if (element) {
    const target = { el: to.hash, top: parseFloat(getComputedStyle(element).scrollMarginTop) }
    return from === START_LOCATION ? document.fonts.ready.then(() => target) : target
  }
  return from === START_LOCATION || (to.path === from.path && to.hash === from.hash) ? false : { top: 0 }
}

let silent = 0

export const view = ref(0)

const history = import.meta.env.SSR ? createMemoryHistory() : createWebHistory()
const { createHref } = history
history.createHref = path => createHref(withSlash(path))

export const router = createRouter({
  history,
  routes: pages.concat(kit, moved, { path: "/:pathMatch(.*)*", name: "missing", component: { render: () => null } }),
  scrollBehavior: (to, from) => !silent && scrollTarget(to, from)
})

function parentRoute(route) {
  const parts = route.path.replace(/\/$/, "").split("/")
  for (let i = 1; i < parts.length; i++) {
    const path = parts.slice(0, -i).join("/") || "/"
    if (router.resolve(path).name !== "missing") return { path, query: route.query, replace: true }
  }
  return { path: "/", query: route.query, replace: true }
}

export const notFound = route => router.replace(parentRoute(route))

export function silentReplace(to) {
  silent++
  const { path, query, hash } = router.resolve(to)
  return router.replace({ path, query, hash, force: true }).finally(() => silent--)
}

const first = router.resolve(import.meta.env.SSR ? "/" : location.pathname)

export const start = first.name === "missing" ? router.resolve(parentRoute(first)) : first

if (!import.meta.env.SSR) {
  router.beforeEach(async to => {
    if (to.name === "missing") return parentRoute(to)
    const path = withSlash(to.path)
    if (path !== to.path) return { path, query: to.query, hash: to.hash }
    const page = await to.meta.find?.(to)
    if (page?.missing) return parentRoute(to)
    if (page?.redirect) return { path: page.redirect, query: to.query, replace: true }
    document.title = page?.title ?? to.meta.title
  })

  router.afterEach((to, from, failure) => {
    if (failure || silent || (to.path === from.path && to.hash !== from.hash)) return
    view.value++
    if (to.meta.frame) nextTick(analytics)
  })

  let preloadError
  addEventListener("vite:preloadError", event => preloadError = event.payload)
  router.onError((error, to, from) => {
    if (error === preloadError && from !== START_LOCATION) location.assign(to.fullPath)
  })

  router.beforeResolve((to, from) => silent ? undefined : crossfade(to, from))
  router.afterEach(crossfaded)
}
