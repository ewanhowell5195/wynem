export const toChannels = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16))

export const toHex = colour => `#${colour.map(channel => Math.round(Math.max(0, Math.min(channel, 255))).toString(16).padStart(2, "0")).join("").toUpperCase()}`

export const mix = (from, to, weight) => from.map((channel, i) => channel * (1 - weight) + to[i] * weight)

export function toHsl(colour) {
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

export function fromHsl(hue, saturation, lightness) {
  const spread = saturation / 100 * Math.min(lightness, 100 - lightness) / 100
  return [0, 8, 4].map(offset => {
    const k = (offset + hue / 30) % 12
    return (lightness / 100 - spread * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255
  })
}

function toLinear(channel) {
  const value = channel / 255
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
}

function luminance(hex) {
  const [red, green, blue] = toChannels(hex).map(toLinear)
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

export function contrast(first, second) {
  const [light, dark] = [luminance(first), luminance(second)].sort((a, b) => b - a)
  return (light + 0.05) / (dark + 0.05)
}
