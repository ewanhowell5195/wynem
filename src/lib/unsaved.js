import { ref, watch, onMounted, onBeforeUnmount } from "vue"
import { onBeforeRouteLeave, onBeforeRouteUpdate } from "vue-router"

export function useUnsavedGuard(unsaved) {
  const blocked = ref(0)

  function guard() {
    if (!unsaved.value) return
    blocked.value++
    return false
  }

  function onUnload(e) {
    if (unsaved.value) e.preventDefault()
  }

  watch(unsaved, value => {
    if (!value) blocked.value = 0
  })

  onBeforeRouteLeave(guard)
  onBeforeRouteUpdate(guard)
  onMounted(() => addEventListener("beforeunload", onUnload))
  onBeforeUnmount(() => removeEventListener("beforeunload", onUnload))

  return blocked
}
