import { createRouter, createWebHistory } from "vue-router"
import { site } from "./lib/site.js"
import routes from "./routes.js"

const pages = import.meta.glob("./pages/*.vue")

const catchAll = "/:pathMatch(.*)*"

let silent = 0

export const router = createRouter({
  history: createWebHistory(),
  routes: routes.map(r => ({
    path: r.path,
    component: pages[`./pages/${r.page}.vue`],
    props: true,
    meta: Object.assign({ title: "Wynem" }, r.meta)
  })).concat({ path: catchAll, component: { render: () => null } }),
  scrollBehavior: (to, from) => silent || to.path === from.path ? false : { top: 0 }
})

export function silentReplace(to) {
  silent++
  const { path, query, hash } = router.resolve(to)
  return router.replace({ path, query, hash, force: true }).finally(() => silent--)
}

function parentRoute(route) {
  const parts = route.path.replace(/\/$/, "").split("/")
  for (let i = 1; i < parts.length; i++) {
    const path = parts.slice(0, -i).join("/") || "/"
    if (router.resolve(path).matched[0]?.path !== catchAll) return { path, query: route.query, replace: true }
  }
  return { path: "/", query: route.query, replace: true }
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

router.beforeEach((to, from) => {
  if (silent) return
  if (isSamePage(from, to)) return false
  if (to.matched[0]?.path === catchAll) return parentRoute(to)
  const redirect = to.path === "/" && homeRedirect(to.query)
  if (redirect) return Object.assign(redirect, { replace: true })
  document.title = to.meta.title
})

router.afterEach((to, from, failure) => {
  if (failure || silent) return
  site.view++
  if (!to.meta.persistent || to.matched[0] !== from.matched[0]) site.page++
})
