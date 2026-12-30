import { toChannels, toHsl } from "../lib/colours.js"

const withAlpha = (name, values, alpha) => alpha === 1 ? `${name}(${values.join(", ")})` : `${name}a(${values.concat(+alpha.toFixed(2)).join(", ")})`

const percentages = ([hue, saturation, lightness]) => [Math.round(hue) % 360, `${Math.round(saturation)}%`, `${Math.round(lightness)}%`]

const formatters = {
  hex: ({ hex }) => hex,
  rgb: ({ channels, alpha }) => withAlpha("rgb", channels, alpha),
  hsl: ({ channels, alpha }) => withAlpha("hsl", percentages(toHsl(channels)), alpha)
}

export const formats = [{ value: "hex", label: "Hex" }, { value: "rgb", label: "RGB" }, { value: "hsl", label: "HSL" }]

export const sorts = [{ value: "brightness", label: "Brightness" }, { value: "hue", label: "Hue" }]

export function readColour(hex) {
  const channels = toChannels(hex)
  const alpha = parseInt(hex.slice(7, 9) || "FF", 16) / 255
  return { hex: hex.slice(0, alpha === 1 ? 7 : 9).toUpperCase(), channels, alpha }
}

export const formatColour = (colour, format) => formatters[format](colour)

export function sortByHue(colours) {
  const keyed = colours.map(colour => {
    const [hue, saturation, lightness] = toHsl(colour.channels)
    return { colour, group: saturation < 5 ? 12 : Math.round(hue / 30) % 12, lightness }
  })
  return keyed.sort((a, b) => a.group - b.group || a.lightness - b.lightness).map(({ colour }) => colour)
}
