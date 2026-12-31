import { h } from "vue"
import features from "../../content/features.json"
import { data, loadCommands } from "../lib/commands.js"

const files = import.meta.glob("/content/features/*.json", { import: "default" })

export { features }
export { featureColour, pathToFeature } from "./names.js"
export const featureGroups = Array.from(Map.groupBy(features, feature => feature.category), ([name, features]) => ({ name, features }))

export async function loadFeature(feature) {
  const [{ default: FeaturePage }, content] = await Promise.all([import("./FeaturePage.vue"), files[`/content/features/${feature.id}.json`](), data.value ?? loadCommands()])
  return { render: () => h(FeaturePage, { feature, content }) }
}
