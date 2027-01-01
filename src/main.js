import { createApp } from "vue"
import { router } from "./router.js"
import App from "./App.vue"

const root = document.getElementById("app")
const app = createApp(App).use(router)

const inputs = () => Array.from(root.querySelectorAll("input"))
const drifting = () => root.getAnimations({ subtree: true }).filter(animation => animation instanceof CSSAnimation)

function mount() {
  const started = drifting()[0]?.startTime
  const typed = inputs().map(({ value, defaultValue }) => value !== defaultValue && value)
  const focused = inputs().indexOf(document.activeElement)
  // without a height, measuring the page mid-replacement makes the browser scroll to the top
  root.style.minHeight = `${root.offsetHeight}px`
  app.mount(root)
  root.style.minHeight = ""
  if (typeof started === "number") for (const animation of drifting()) animation.startTime = started
  for (const [i, input] of inputs().entries()) {
    if (typed[i]) {
      input.value = typed[i]
      input.dispatchEvent(new Event("input", { bubbles: true }))
    }
    if (i === focused) input.focus({ preventScroll: true })
  }
}

if (root.firstElementChild?.offsetHeight) router.isReady().then(mount)
else mount()
