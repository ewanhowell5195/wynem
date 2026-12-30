import { toChannels, toHex, toHsl, fromHsl, mix } from "./colours.js"
import { pickFile } from "./images.js"

const vertical = "M169.94 252.433c-5.294-.315-10.113-2.442-13.731-6.06-2.909-2.909-4.879-6.645-5.789-10.981-.257-1.224-.283-6.394-.334-65.875l-.055-64.547 2.153.103c6.456.309 12.652 2.078 18.315 5.229 1.619.901 3.826 2.288 4.23 2.659.104.095.355.286.559.424s.507.364.675.502l1.03.831c.939.751 4.412 4.224 5.163 5.163l.831 1.03c.138.167.364.471.502.674s.329.455.424.559c.371.404 1.758 2.611 2.659 4.23 2.475 4.447 4.069 9.148 4.896 14.441.284 1.817.301 4.452.301 47.419l-.292 47.009c-.648 3.36-2.072 6.584-4.022 9.107-4.133 5.348-10.91 8.475-17.513 8.082zm-112.484-58.71c-4.477-.391-9.378-1.643-13.354-3.413-2.571-1.144-6.82-3.565-7.742-4.412-.104-.095-.355-.286-.559-.424a10.75 10.75 0 0 1-.674-.502l-1.03-.831c-.939-.751-4.412-4.224-5.163-5.163l-.831-1.03c-.138-.167-.364-.471-.502-.674s-.329-.455-.424-.559c-.371-.404-1.758-2.611-2.659-4.23-2.475-4.447-4.069-9.148-4.896-14.441-.284-1.817-.301-4.452-.301-47.419l.292-47.009c.648-3.36 2.072-6.584 4.022-9.107 3.987-5.159 9.923-8.055 16.51-8.055 3.827 0 7.059.845 10.37 2.71 5.225 2.944 8.836 8.031 10.154 14.304.257 1.224.283 6.392.334 65.849l.055 64.521-1.466-.028c-.807-.015-1.768-.054-2.136-.086z"
const horizontal = "M22.415 235.547c-5.412-.371-10.111-2.447-13.731-6.066-3.916-3.916-6.033-9.086-6.033-14.734 0-3.827.845-7.059 2.71-10.37 2.944-5.225 8.031-8.836 14.304-10.154 1.224-.257 6.394-.283 65.875-.334l64.547-.055-.103 2.153c-.309 6.456-2.078 12.652-5.229 18.315-.901 1.619-2.288 3.826-2.659 4.23-.095.104-.286.355-.424.559a10.75 10.75 0 0 1-.502.675l-.831 1.03c-.751.939-4.224 4.412-5.163 5.163l-1.03.831c-.167.138-.471.364-.674.502s-.455.329-.559.424c-.404.371-2.611 1.758-4.23 2.659-4.361 2.427-8.893 3.98-14.274 4.891-1.651.28-4.428.299-46.499.316-24.608.01-45.081-.005-45.495-.034zm38.689-132.672c.309-6.456 2.078-12.652 5.229-18.315.901-1.619 2.288-3.826 2.659-4.23.095-.104.286-.355.424-.559s.364-.507.502-.674l.831-1.03c.751-.939 4.224-4.412 5.163-5.163l1.03-.831a10.75 10.75 0 0 1 .674-.502c.204-.138.455-.329.559-.424.404-.371 2.611-1.758 4.23-2.659 4.447-2.475 9.148-4.069 14.441-4.896 1.817-.284 4.452-.301 47.419-.301l47.009.292c3.36.648 6.584 2.072 9.107 4.022 5.159 3.987 8.055 9.923 8.055 16.51 0 3.827-.845 7.059-2.71 10.37-2.944 5.225-8.031 8.836-14.304 10.154-1.224.257-6.394.283-65.875.334l-64.547.055z"

const SIZE = 1024
const PICTURE = { start: 369, size: 285 }

export const defaultColours = ["#6C80F6", "#CCCCCC", "#1F1F21", "#000000"]

function drawShape(bars, crossbars) {
  const shape = new OffscreenCanvas(SIZE, SIZE)
  const ctx = shape.getContext("2d")
  ctx.translate(175, 35)
  ctx.scale(3.19075145, 3.19075145)
  ctx.fillStyle = bars
  ctx.fill(new Path2D(vertical))
  ctx.fillStyle = crossbars
  ctx.fill(new Path2D(horizontal))
  return shape
}

function castShadow(ctx, shape, shadow) {
  ctx.shadowColor = `${shadow}80`
  ctx.shadowBlur = 30
  ctx.drawImage(shape, 0, 0)
}

function drawPicture(ctx, image) {
  const scale = PICTURE.size / Math.max(image.width, image.height)
  const width = image.width * scale
  const height = image.height * scale
  ctx.drawImage(image, PICTURE.start + (PICTURE.size - width) / 2, PICTURE.start + (PICTURE.size - height) / 2, width, height)
}

// Has to match functions/images/makeWynemLogo.js in the bot
export function drawWynemLogo(canvas, [bars, crossbars, background, shadow], image) {
  canvas.width = canvas.height = SIZE
  const ctx = canvas.getContext("2d")
  ctx.fillStyle = background
  ctx.fillRect(0, 0, SIZE, SIZE)
  if (image) drawPicture(ctx, image)
  castShadow(ctx, drawShape(bars, crossbars), shadow)
}

const WHITE = [255, 255, 255]
const BLACK = [0, 0, 0]
const SAMPLE = 64
const EMPTY_PICTURE = { accent: [108, 128, 246], background: [50, 51, 57] }

// Has to match functions/images/makeWynemLogo.js in the bot
function tintBackground(accent) {
  if (toHex(accent) === defaultColours[0]) return toChannels(defaultColours[2])
  const [hue, , lightness] = toHsl(accent)
  const saturation = 12 * Math.min(1, chroma(accent) / .15)
  const darkness = 6 + lightness * .28
  const dark = fromHsl(hue, saturation, darkness)
  return distance(accent, dark) < 150 ? fromHsl(hue, saturation, 94 - darkness) : dark
}

function fillIn(accent, background) {
  const pale = mix(accent, WHITE, .8)
  return [accent, distance(pale, background) < 120 ? mix(accent, background, .5) : pale, background, BLACK].map(toHex)
}

const distance = (a, b) => a.reduce((sum, channel, i) => sum + Math.abs(channel - b[i]), 0)

const chroma = colour => (Math.max(...colour) - Math.min(...colour)) / 255

function hueDifference(a, b) {
  const difference = Math.abs(toHsl(a)[0] - toHsl(b)[0])
  return Math.min(difference, 360 - difference)
}

function extractColours(data) {
  const buckets = new Map()
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 128) continue
    const key = `${data[i] >> 4},${data[i + 1] >> 4},${data[i + 2] >> 4}`
    const bucket = buckets.get(key) ?? { sum: [0, 0, 0], count: 0 }
    for (let c = 0; c < 3; c++) bucket.sum[c] += data[i + c]
    bucket.count++
    buckets.set(key, bucket)
  }
  if (!buckets.size) return EMPTY_PICTURE
  const colours = Array.from(buckets.values(), ({ sum, count }) => ({ colour: sum.map(channel => channel / count), count }))
  const background = colours.reduce((most, entry) => entry.count > most.count ? entry : most).colour
  let accent
  let accentScore = -1
  for (const { colour, count } of colours) {
    if (distance(colour, background) < 120) continue
    if (chroma(background) > .15 && chroma(colour) > .15 && hueDifference(colour, background) < 45) continue
    const score = (chroma(colour) + .01) * Math.sqrt(count)
    if (score > accentScore) {
      accentScore = score
      accent = colour
    }
  }
  accent ??= background
  return { accent, background: distance(accent, background) < 120 ? tintBackground(accent) : background }
}

export const coloursFromOne = hex => fillIn(toChannels(hex), tintBackground(toChannels(hex)))

export const isFromOneColour = colours => coloursFromOne(colours[0]).every((hex, i) => distance(toChannels(hex), toChannels(colours[i])) <= 12)

export async function coloursFromPicture(url) {
  const image = new Image
  image.crossOrigin = "anonymous"
  image.referrerPolicy = "no-referrer"
  image.src = url
  await image.decode()
  const ctx = new OffscreenCanvas(SAMPLE, SAMPLE).getContext("2d")
  ctx.drawImage(image, 0, 0, SAMPLE, SAMPLE)
  const { accent, background } = extractColours(ctx.getImageData(0, 0, SAMPLE, SAMPLE).data)
  return fillIn(accent, background)
}

const readPixels = canvas => canvas.getContext("2d").getImageData(0, 0, SIZE, SIZE).data

const snapToDefault = (hex, i) => toChannels(hex).every((channel, c) => Math.abs(channel - toChannels(defaultColours[i])[c]) <= 2) ? defaultColours[i] : hex

async function loadPixels(url) {
  const address = new URL(url)
  address.pathname = address.pathname.replace(/\.webp$/, ".png")
  address.searchParams.set("size", SIZE)
  const image = new Image
  image.crossOrigin = "anonymous"
  image.src = address
  await image.decode()
  const canvas = new OffscreenCanvas(SIZE, SIZE)
  canvas.getContext("2d").drawImage(image, 0, 0, SIZE, SIZE)
  return readPixels(canvas)
}

const inPicture = i => [i % SIZE, Math.floor(i / SIZE)].every(n => n >= PICTURE.start && n < PICTURE.start + PICTURE.size)

function readShadow(pixels, bars, strengths, background) {
  const sum = [0, 0, 0]
  let total = 0
  for (let i = 0; i < SIZE * SIZE; i++) {
    const strength = strengths[i * 4 + 3] / 255
    if (bars[i * 4 + 3] || strength < .1 || inPicture(i)) continue
    for (let c = 0; c < 3; c++) sum[c] += pixels[i * 4 + c] - background[c] * (1 - strength)
    total += strength
  }
  return sum.map(channel => channel / total)
}

const touchesBars = (bars, at) => [-1, 0, 1].some(y => [-1, 0, 1].some(x => bars[at + (y * SIZE + x) * 4 + 3]))

async function readPicture(pixels, bars, strengths, background, shadow) {
  const { start, size } = PICTURE
  const picture = new ImageData(size, size)
  let found = false
  for (let i = 0; i < size * size; i++) {
    const at = ((start + Math.floor(i / size)) * SIZE + start + i % size) * 4
    if (touchesBars(bars, at)) continue
    const strength = strengths[at + 3] / 255
    const colour = [0, 1, 2].map(c => (pixels[at + c] - shadow[c] * strength) / (1 - strength))
    if (colour.every((channel, c) => Math.abs(channel - background[c]) < 12)) continue
    picture.data.set(colour.concat(255), i * 4)
    found = true
  }
  if (!found) return
  const canvas = new OffscreenCanvas(size, size)
  canvas.getContext("2d").putImageData(picture, 0, 0)
  return (await pickFile(await canvas.convertToBlob())).url
}

export async function readWynemLogo(url) {
  const pixels = await loadPixels(url)
  const shape = drawShape("#000", "#000")
  const shaded = new OffscreenCanvas(SIZE, SIZE)
  castShadow(shaded.getContext("2d"), shape, "#000000")
  const [bars, strengths] = [readPixels(shape), readPixels(shaded)]
  const [vertical, horizontal, background] = [[300, 300], [600, 300], [5, 5]].map(([x, y]) => Array.from(pixels.slice((y * SIZE + x) * 4, (y * SIZE + x) * 4 + 3)))
  const shadow = readShadow(pixels, bars, strengths, background)
  return { colours: [vertical, horizontal, background, shadow].map(toHex).map(snapToDefault), image: await readPicture(pixels, bars, strengths, background, shadow) }
}
