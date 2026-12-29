import { ref } from "vue"
import { useRoute } from "vue-router"
import { requestData } from "./account.js"
import { notFound } from "../router.js"

export function useTool(target, tool) {
  const route = useRoute()
  const path = `/tools/${target.id}/${tool}`

  const details = ref()
  const loadFailed = ref(false)

  async function open() {
    loadFailed.value = false
    try {
      details.value = await requestData(path)
    } catch (err) {
      if (err.status === 404) return notFound(route)
      console.error(err)
      loadFailed.value = true
    }
  }

  const view = (name, params) => requestData(`${path}/${name}?${new URLSearchParams(params)}`)
  const act = (action, body = {}) => requestData(`${path}/${action}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })

  open()

  return { details, loadFailed, open, view, act }
}
