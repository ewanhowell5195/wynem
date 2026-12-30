import { shallowRef } from "vue"
import { API } from "../lib/api.js"
import { data } from "../lib/commands.js"

export const usage = shallowRef()

export async function loadUsage() {
  const r = await fetch(`${API}/usage`)
  if (!r.ok) throw new Error(`/usage answered ${r.status}`)
  usage.value = await r.json()
}

export const mostUsed = (counts, amount) => Object.entries(counts).filter(([id]) => Object.hasOwn(data.value.commands, id)).sort((a, b) => b[1] - a[1]).slice(0, amount)
