const vertical = "M169.94 252.433c-5.294-.315-10.113-2.442-13.731-6.06-2.909-2.909-4.879-6.645-5.789-10.981-.257-1.224-.283-6.394-.334-65.875l-.055-64.547 2.153.103c6.456.309 12.652 2.078 18.315 5.229 1.619.901 3.826 2.288 4.23 2.659.104.095.355.286.559.424s.507.364.675.502l1.03.831c.939.751 4.412 4.224 5.163 5.163l.831 1.03c.138.167.364.471.502.674s.329.455.424.559c.371.404 1.758 2.611 2.659 4.23 2.475 4.447 4.069 9.148 4.896 14.441.284 1.817.301 4.452.301 47.419l-.292 47.009c-.648 3.36-2.072 6.584-4.022 9.107-4.133 5.348-10.91 8.475-17.513 8.082zm-112.484-58.71c-4.477-.391-9.378-1.643-13.354-3.413-2.571-1.144-6.82-3.565-7.742-4.412-.104-.095-.355-.286-.559-.424a10.75 10.75 0 0 1-.674-.502l-1.03-.831c-.939-.751-4.412-4.224-5.163-5.163l-.831-1.03c-.138-.167-.364-.471-.502-.674s-.329-.455-.424-.559c-.371-.404-1.758-2.611-2.659-4.23-2.475-4.447-4.069-9.148-4.896-14.441-.284-1.817-.301-4.452-.301-47.419l.292-47.009c.648-3.36 2.072-6.584 4.022-9.107 3.987-5.159 9.923-8.055 16.51-8.055 3.827 0 7.059.845 10.37 2.71 5.225 2.944 8.836 8.031 10.154 14.304.257 1.224.283 6.392.334 65.849l.055 64.521-1.466-.028c-.807-.015-1.768-.054-2.136-.086z"
const horizontal = "M22.415 235.547c-5.412-.371-10.111-2.447-13.731-6.066-3.916-3.916-6.033-9.086-6.033-14.734 0-3.827.845-7.059 2.71-10.37 2.944-5.225 8.031-8.836 14.304-10.154 1.224-.257 6.394-.283 65.875-.334l64.547-.055-.103 2.153c-.309 6.456-2.078 12.652-5.229 18.315-.901 1.619-2.288 3.826-2.659 4.23-.095.104-.286.355-.424.559a10.75 10.75 0 0 1-.502.675l-.831 1.03c-.751.939-4.224 4.412-5.163 5.163l-1.03.831c-.167.138-.471.364-.674.502s-.455.329-.559.424c-.404.371-2.611 1.758-4.23 2.659-4.361 2.427-8.893 3.98-14.274 4.891-1.651.28-4.428.299-46.499.316-24.608.01-45.081-.005-45.495-.034zm38.689-132.672c.309-6.456 2.078-12.652 5.229-18.315.901-1.619 2.288-3.826 2.659-4.23.095-.104.286-.355.424-.559s.364-.507.502-.674l.831-1.03c.751-.939 4.224-4.412 5.163-5.163l1.03-.831a10.75 10.75 0 0 1 .674-.502c.204-.138.455-.329.559-.424.404-.371 2.611-1.758 4.23-2.659 4.447-2.475 9.148-4.069 14.441-4.896 1.817-.284 4.452-.301 47.419-.301l47.009.292c3.36.648 6.584 2.072 9.107 4.022 5.159 3.987 8.055 9.923 8.055 16.51 0 3.827-.845 7.059-2.71 10.37-2.944 5.225-8.031 8.836-14.304 10.154-1.224.257-6.394.283-65.875.334l-64.547.055z"

const SIZE = 1024
const WHITE = [255, 255, 255]

const toChannels = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16))

const toHex = colour => `#${colour.map(channel => Math.round(Math.max(0, Math.min(channel, 255))).toString(16).padStart(2, "0")).join("").toUpperCase()}`

const mix = (from, to, weight) => from.map((channel, i) => channel * (1 - weight) + to[i] * weight)

const distance = (a, b) => a.reduce((sum, channel, i) => sum + Math.abs(channel - b[i]), 0)

const chroma = colour => (Math.max(...colour) - Math.min(...colour)) / 255

function toHsl(colour) {
  const [red, green, blue] = colour.map(channel => channel / 255)
  const max = Math.max(red, green, blue)
  const min = Math.min(red, green, blue)
  const range = max - min
  const lightness = (max + min) / 2
  if (!range) return [0, 0, lightness * 100]
  const sector = max === red ? (green - blue) / range : max === green ? 2 + (blue - red) / range : 4 + (red - green) / range
  const saturation = range / (lightness <= .5 ? max + min : 2 - max - min)
  return [(sector * 60 + 360) % 360, saturation * 100, lightness * 100]
}

function fromHsl(hue, saturation, lightness) {
  const spread = saturation / 100 * Math.min(lightness, 100 - lightness) / 100
  return [0, 8, 4].map(offset => {
    const k = (offset + hue / 30) % 12
    return (lightness / 100 - spread * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255
  })
}

// Has to match functions/images/makeWynemLogo.js in the bot
function tintBackground(accent) {
  if (toHex(accent) === "#6C80F6") return toChannels("#1F1F21")
  const [hue, , lightness] = toHsl(accent)
  const saturation = 12 * Math.min(1, chroma(accent) / .15)
  const darkness = 6 + lightness * .28
  const dark = fromHsl(hue, saturation, darkness)
  return distance(accent, dark) < 150 ? fromHsl(hue, saturation, 94 - darkness) : dark
}

export function coloursFromOne(hex) {
  const accent = toChannels(hex)
  const background = tintBackground(accent)
  const pale = mix(accent, WHITE, .8)
  return [accent, distance(pale, background) < 120 ? mix(accent, background, .5) : pale, background].map(toHex)
}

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

// Has to match functions/images/makeWynemLogo.js in the bot
export function drawWynemLogo(canvas, [bars, crossbars, background]) {
  canvas.width = canvas.height = SIZE
  const ctx = canvas.getContext("2d")
  ctx.fillStyle = background
  ctx.fillRect(0, 0, SIZE, SIZE)
  ctx.shadowColor = "#00000080"
  ctx.shadowBlur = 30
  ctx.drawImage(drawShape(bars, crossbars), 0, 0)
}
