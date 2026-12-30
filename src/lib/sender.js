import { ref } from "vue"
import { useRoute } from "vue-router"
import { requestData } from "./account.js"
import { errorsWithout } from "./fields.js"
import { notFound } from "../router.js"

const drafts = new Map()

export function useSender(target, tool, empty) {
  const route = useRoute()
  const path = `/tools/${target.id}/${tool}`

  const details = ref()
  const draft = ref()
  const errors = ref({})
  const loadFailed = ref(false)
  const busy = ref(false)
  const failed = ref(false)
  const sent = ref()

  function start(values) {
    draft.value = values
    drafts.set(path, values)
  }

  async function open() {
    loadFailed.value = false
    try {
      details.value = await requestData(path)
      if (details.value) start(drafts.get(path) ?? Object.assign({ channel: "" }, empty(details.value)))
    } catch (err) {
      if (err.status === 404) return notFound(route)
      console.error(err)
      loadFailed.value = true
    }
  }

  function change(part, id, value) {
    if (part) draft.value[part][id] = value
    else draft.value[id] = value
    errors.value = errorsWithout(errors.value, part ? `${part}.${id}` : id)
    sent.value = null
    failed.value = false
  }

  function clear() {
    start(Object.assign({ channel: draft.value.channel }, empty(details.value)))
    errors.value = {}
    sent.value = null
    failed.value = false
  }

  async function send() {
    busy.value = true
    failed.value = false
    sent.value = null
    try {
      const result = await requestData(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(draft.value) })
      if (!result) return
      errors.value = result.errors ?? {}
      if (result.url) sent.value = { url: result.url, channel: details.value.channels.find(channel => channel.value === draft.value.channel)?.label }
    } catch (err) {
      console.error(err)
      failed.value = true
    } finally {
      busy.value = false
    }
  }

  open()

  return { details, draft, errors, loadFailed, busy, failed, sent, open, change, clear, send }
}
