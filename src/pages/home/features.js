import { ref } from "vue"
import { fetchJSON } from "../../lib/json.js"
import { toTitleCase } from "../../lib/titles.js"

export function useFeatures() {
  const features = ref([])

  async function load() {
    const all = await fetchJSON("features")
    if (!all) throw new Error("features.json failed to load")
    features.value = all.map(feature => Object.assign({ name: toTitleCase(feature.id.replace(/-/g, " ")) }, feature))
  }

  load()

  return features
}
