import { h } from "vue"
import features from "../../content/features.json"

const files = import.meta.glob("/content/features/*.json", { import: "default" })

const colours = { "Moderation": "red", "Server setup": "blue", "Messages": "green", "Images": "pink", "Minecraft": "amber" }

export { features }
export const pathToFeature = id => `/features/${id}`
export const featureColour = feature => colours[feature.category]
export const featureGroups = Array.from(Map.groupBy(features, feature => feature.category), ([name, features]) => ({ name, features }))

export async function loadFeature(feature) {
  const [{ default: FeaturePage }, content] = await Promise.all([import("./FeaturePage.vue"), files[`/content/features/${feature.id}.json`]()])
  return { render: () => h(FeaturePage, { feature, content }) }
}
