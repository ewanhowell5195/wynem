import { request, requestData } from "./account.js"

const MAX_SIZE = 8388608
const MAX_SIDE = 4096
const TOO_BIG = "The maximum file size is `8 MB`"

const picked = new Map()

function measure(url) {
  return new Promise(resolve => {
    const image = new Image()
    image.referrerPolicy = "no-referrer"
    image.onload = () => resolve({ width: image.naturalWidth, height: image.naturalHeight })
    image.onerror = () => resolve({})
    image.src = url
  })
}

async function pick(url, send, unreadable) {
  const { width, height } = await measure(url)
  if (!width || !height) return { error: unreadable }
  if (width > MAX_SIDE || height > MAX_SIDE) return { error: `Images cannot be larger than \`${MAX_SIDE}x${MAX_SIDE}\`` }
  picked.set(url, { send })
  return { id: url, url, width, height }
}

const upload = (type, body) => requestData("/images", { method: "POST", headers: { "Content-Type": type }, body })

export async function pickFile(file) {
  if (!file.type.startsWith("image/")) return { error: "That file isn't an image" }
  if (file.size > MAX_SIZE) return { error: TOO_BIG }
  return pick(URL.createObjectURL(file), () => upload(file.type, file), "That file couldn't be opened as an image")
}

export async function pickUrl(address) {
  const url = /^https?:\/\//i.test(address) ? address : `https://${address}`
  return pick(url, () => upload("application/json", JSON.stringify({ url })), "There was no image found at that URL")
}

async function isStored(id) {
  try {
    await request(`/images/${id}`)
    return true
  } catch (err) {
    if (err.status !== 404) throw err
    return false
  }
}

async function store(pick) {
  if (pick.id && await isStored(pick.id)) return { id: pick.id }
  try {
    const result = await pick.send()
    pick.id = result?.id
    return result
  } catch (err) {
    if (err.status !== 413) throw err
    return { error: TOO_BIG }
  }
}

export const isPicked = id => picked.has(id)

export const uploadImage = id => store(picked.get(id))

export function shapeProblem({ width, height }, { minSize, maxSize }) {
  if (width / height > maxSize[0] / minSize[1] || height / width > maxSize[1] / minSize[0]) return `The image must be between \`${minSize.join("x")}\` and \`${maxSize.join("x")}\` in size`
}

export async function uploadPicked(fields, content) {
  const uploaded = {}
  for (const { id } of fields.filter(field => field.input === "imageAreas")) {
    const pick = picked.get(content[id]?.background)
    if (!pick) continue
    const result = await store(pick)
    if (!result) return
    if (result.error) return { errors: { [`content.${id}`]: result.error } }
    uploaded[id] = Object.assign({}, content[id], { background: result.id })
  }
  return { content: Object.assign({}, content, uploaded) }
}
