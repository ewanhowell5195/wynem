import { ref } from "vue"
import { API } from "./api.js"

export const account = ref()
export const user = ref(readUser())
export const servers = ref([])
export const serversLoaded = ref(false)
export const serverCount = ref(import.meta.env.SSR ? 0 : Number(localStorage.getItem("servers")))

let loadingServers

function readUser() {
  if (import.meta.env.SSR) return null
  const stored = JSON.parse(localStorage.getItem("user"))
  return stored?.expires > Date.now() ? stored : null
}

function setAccount(value) {
  account.value = value
  user.value = value.user
  localStorage.setItem("user", JSON.stringify(value.user))
}

export const jsonRequest = (method, body) => ({ method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })

export async function request(path = "", options) {
  const r = await fetch(`${API}/account${path}`, Object.assign({ credentials: "include" }, options))
  if (!r.ok) throw Object.assign(new Error(`/account${path} answered ${r.status}`), { status: r.status })
  return r
}

export async function loadAccount() {
  setAccount(await request().then(r => r.json()))
}

async function requestSignedIn(path, options) {
  try {
    return await request(path, options)
  } catch (err) {
    if (err.status !== 401) throw err
    await loadAccount()
    if (account.value.user) throw err
  }
}

export async function requestData(path, options) {
  const r = await requestSignedIn(path, options)
  return r?.json()
}

async function readServers(first) {
  const r = await requestSignedIn(`/servers?${new URLSearchParams(first && { first })}`)
  if (!r) return
  const reader = r.body.pipeThrough(new TextDecoderStream()).getReader()
  let found = []
  let failed = []
  let text = ""
  while (true) {
    const { value, done } = await reader.read()
    if (done) break
    const lines = (text + value).split("\n")
    text = lines.pop()
    const checked = lines.map(line => JSON.parse(line))
    found = found.concat(checked.filter(server => !server.failed))
    failed = failed.concat(checked.filter(server => server.failed))
    if (!serversLoaded.value) servers.value = found
  }
  if (failed.length) throw new Error(`Wynem couldn't check these servers: ${failed.map(server => server.id).join(", ")}`)
  servers.value = found
  serversLoaded.value = true
  serverCount.value = found.filter(server => !server.invite).length
  localStorage.setItem("servers", serverCount.value)
}

export function loadServers(first) {
  loadingServers ??= readServers(first).finally(() => loadingServers = null)
  return loadingServers
}

export async function signOut() {
  await request("/signout", jsonRequest("POST"))
  setAccount({ user: null })
  servers.value = []
  serversLoaded.value = false
}

export function signInUrl(path) {
  return `${API}/account/login?return=${encodeURIComponent(path)}`
}
