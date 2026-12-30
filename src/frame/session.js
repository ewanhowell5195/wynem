import { ref } from "vue"
import { signOut } from "../lib/account.js"

export const signOutFailed = ref(false)

export async function leave() {
  signOutFailed.value = false
  try {
    await signOut()
    return true
  } catch (err) {
    console.error(err)
    signOutFailed.value = true
    return false
  }
}
