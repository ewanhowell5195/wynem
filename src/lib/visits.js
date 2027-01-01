export function gtag() {
  dataLayer.push(arguments)
}

if (!import.meta.env.SSR) {
  window.dataLayer = window.dataLayer || []
  gtag("js", new Date())
  gtag("config", "G-DH61BQEMV2", {
    send_page_view: false,
    cookie_flags: "max-age=7200;SameSite=Strict"
  })
}

let lastAnalytics = ""
export function analytics() {
  if (location.href === lastAnalytics || /^\/dashboard\/(\d|(personal\/)?[\w-]+\/(edit|duplicate|import))/.test(location.pathname)) return
  const title = document.title.split(" - ").filter(e => e !== "Wynem")
  if (!title.length) title.push("Home")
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
