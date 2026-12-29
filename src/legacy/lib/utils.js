import { toTitleCase } from "./titles.js"

window.dataLayer = window.dataLayer || []
export function gtag() {
  dataLayer.push(arguments)
}
gtag("js", new Date())
gtag("config", "G-DH61BQEMV2", {
  send_page_view: false,
  cookie_flags: "max-age=7200;SameSite=Strict"
})

let lastAnalytics = ""
export function analytics() {
  if (location.href === lastAnalytics || /^\/dashboard\/(\d|personal\/[\w-]+\/(edit|duplicate|import))/.test(location.pathname)) return
  const title = document.title.split(" - ").filter(e => e !== "Wynem")
  if (!title.length) title.push("Home")
  if (location.pathname.startsWith("/commands")) {
    const path = location.pathname.split("/").filter(e => e).slice(1)
    if (path.length) {
      title.push(toTitleCase(path[0]))
      if (path.length > 1) title.push(toTitleCase(path[path.length - 1]))
    }
  }
  gtag("event", "page_view", {
    page_title: title.join(" - "),
    page_path: location.pathname,
    page_location: location.href
  })
  lastAnalytics = location.href
}

export function inviteBot(e) {
  e.preventDefault()
  gtag("event", "click_invite", {
    page_title: document.title,
    page_path: location.pathname
  })
  window.open(e.currentTarget.href, "_blank")
}

const jsonCache = {}
export async function fetchJSON(name) {
  if (!(name in jsonCache)) try {
    jsonCache[name] = await fetch(`/assets/json/${name}.json`).then(e => e.json())
  } catch {
    return false
  }
  return jsonCache[name]
}
