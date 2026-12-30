import { createRouter, createWebHistory } from "vue-router"
import * as legacy from "./legacy/router.js"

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

export const router = createRouter({
  history: createWebHistory(),
  routes: kit.concat(legacy.routes, moved, { path: "/:pathMatch(.*)*", name: "missing", component: { render: () => null } }),
  scrollBehavior: (to, from) => to.meta.legacy ? legacy.scrollBehavior(to, from) : to.path === from.path ? false : { top: 0 }
})

function parentRoute(route) {
  const parts = route.path.replace(/\/$/, "").split("/")
  for (let i = 1; i < parts.length; i++) {
    const path = parts.slice(0, -i).join("/") || "/"
    if (router.resolve(path).name !== "missing") return { path, query: route.query, replace: true }
  }
  return { path: "/", query: route.query, replace: true }
}

const first = router.resolve(location.pathname)

export const start = first.name === "missing" ? router.resolve(parentRoute(first)) : first

router.beforeEach(to => {
  if (to.name === "missing") return parentRoute(to)
  if (!to.meta.legacy) document.title = to.meta.title
})

legacy.install(router, parentRoute)
