import { h } from "vue"
import guides from "../../content/guides.json"

const files = import.meta.glob("/content/guides/*.json", { import: "default" })

export { guides }
export const pathToGuide = id => `/guides/${id}`

export async function loadGuide(guide) {
  const [{ default: GuidePage }, content] = await Promise.all([import("./GuidePage.vue"), files[`/content/guides/${guide.id}.json`]()])
  return { render: () => h(GuidePage, { guide, content }) }
}
