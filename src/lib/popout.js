import { ref } from "vue"
import { onClickOutside } from "./outside.js"

const MARGIN = 60

export function usePopout(container, button) {
  const open = ref(false)
  const upwards = ref(false)
  const space = ref(0)

  function show() {
    const { top, bottom } = button.value.getBoundingClientRect()
    const above = top - MARGIN
    const below = innerHeight - bottom - MARGIN
    upwards.value = below < 330 && above > below
    space.value = upwards.value ? above : below
    open.value = true
  }

  function close() {
    open.value = false
    button.value.focus({ preventScroll: true })
  }

  onClickOutside(container, () => open.value = false)

  return { open, upwards, space, show, close }
}
