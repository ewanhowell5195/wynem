import { onMounted, onBeforeUnmount } from "vue"

export function onClickOutside(element, func) {
  const onClick = e => {
    if (!e.composedPath().includes(element.value)) func()
  }
  onMounted(() => document.addEventListener("click", onClick))
  onBeforeUnmount(() => document.removeEventListener("click", onClick))
}
