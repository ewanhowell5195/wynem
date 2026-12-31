import { router } from "../router.js"

export function followLink(e) {
  const path = e.target.closest("a")?.getAttribute("href")
  if (!path?.startsWith("/") || e.ctrlKey || e.metaKey || e.shiftKey) return
  e.preventDefault()
  router.push(path)
}
