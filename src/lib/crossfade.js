import { nextTick, ref } from "vue"
import { START_LOCATION } from "vue-router"

const CAPTURE_WAIT = 200

const fades = new WeakMap()

export const fading = ref(false)

export function crossfade(to, from) {
  if (fading.value || from === START_LOCATION || to.path === from.path) return
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return
  return new Promise(resolve => {
    const shown = new Promise(done => fades.set(to, done))
    const transition = document.startViewTransition(() => {
      clearTimeout(waiting)
      resolve()
      return shown
    })
    // the old page is only captured on the next frame, which never comes while the window isn't being drawn
    const waiting = setTimeout(() => transition.skipTransition(), CAPTURE_WAIT)
    // ready rejects whenever the browser skips a transition, eg when the window is resized
    transition.ready.catch(() => {})
    fading.value = true
    transition.finished.catch(() => {}).finally(() => fading.value = false)
  })
}

export function crossfaded(to, from, failure) {
  const done = fades.get(to)
  if (!done) return
  fades.delete(to)
  // Chrome abandons a transition when the page gets too short for its scroll position, which it can once the next page renders
  if (!failure) scrollTo({ top: 0, behavior: "instant" })
  nextTick().then(() => setTimeout(done))
}
