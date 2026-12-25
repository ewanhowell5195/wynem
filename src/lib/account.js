import { ref } from "vue"

const API = `${import.meta.env.DEV ? "http://localhost:8125" : "https://api.wynem.com"}/account`

export const account = ref()
export const user = ref(readUser())

function readUser() {
  const stored = JSON.parse(localStorage.getItem("user"))
  return stored?.expires > Date.now() ? stored : null
}

function setAccount(value) {
  account.value = value
  user.value = value.user
  localStorage.setItem("user", JSON.stringify(value.user))
}

export async function request(path = "", options) {
  const r = await fetch(API + path, Object.assign({ credentials: "include" }, options))
  if (!r.ok) throw Object.assign(new Error(`/account${path} answered ${r.status}`), { status: r.status })
  return r
}

export async function loadAccount() {
  setAccount(await request().then(r => r.json()))
}

export async function requestData(path, options) {
  try {
    return await request(path, options).then(r => r.json())
  } catch (err) {
    if (err.status !== 401) throw err
    await loadAccount()
    if (account.value.user) throw err
  }
}

export async function signOut() {
  await request("/signout", { method: "POST", headers: { "Content-Type": "application/json" } })
  setAccount({ user: null })
}

export function signInUrl(path) {
  return `${API}/login?return=${encodeURIComponent(path)}`
}
