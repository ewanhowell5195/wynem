import { site } from "./lib/site.js"
import list from "./routes.js"

const pages = import.meta.glob("./pages/*.vue")

let router
let parentRoute
let silent = 0

export const routes = list.map(r => ({
  path: r.path,
  component: pages[`./pages/${r.page}.vue`],
  props: true,
  meta: Object.assign({ title: "Wynem", legacy: true }, r.meta)
}))

export const scrollBehavior = (to, from) => silent || to.path === from.path ? false : { top: 0 }

export function silentReplace(to) {
  silent++
  const { path, query, hash } = router.resolve(to)
  return router.replace({ path, query, hash, force: true }).finally(() => silent--)
}

export function notFound(route) {
  return router.replace(parentRoute(route))
}

function homeRedirect(query) {
  if (query.commands) return { path: `/commands/${query.commands}/${query.command ?? ""}` }
  if ("features" in query) return { path: "/features" }
  if ("privacy" in query) return { path: "/privacy" }
  if (query.cem) return { path: "/cem/", query: { entity: query.cem } }
  if ("cem" in query) return { path: "/cem" }
  if ("cem_animation_doc" in query) return { path: "/cemanimation" }
}

function isSamePage(a, b) {
  const trim = route => route.fullPath.replace(/\/(?=$|[?#])/, "")
  return a.matched.length && trim(a) === trim(b)
}

export function install(instance, findParent) {
  router = instance
  parentRoute = findParent

  router.beforeEach((to, from) => {
    if (silent || !to.meta.legacy) return
    if (isSamePage(from, to)) return false
    const redirect = to.path === "/" && homeRedirect(to.query)
    if (redirect) return Object.assign(redirect, { replace: true })
    document.title = to.meta.title
  })

  router.afterEach((to, from, failure) => {
    if (failure || silent || !to.meta.legacy) return
    site.view++
    if (!to.meta.persistent || to.matched[0] !== from.matched[0]) site.page++
  })
}
