import { h } from "vue"
import library from "./icons.js"

const files = import.meta.glob("../icons/*.svg", { query: "?raw", import: "default", eager: true })

function parseIcon(svg) {
  const attrs = {}
  for (const m of svg.match(/^<svg([^>]*)>/)[1].matchAll(/([\w:-]+)="([^"]*)"/g)) attrs[m[1]] = m[2]
  return { attrs, inner: svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "") }
}

function libraryIcon(svg) {
  const { attrs, inner } = parseIcon(svg)
  return { attrs: { viewBox: attrs.viewBox }, inner: inner.replaceAll(' fill="currentColor"', "") }
}

export function iconsFromFiles(files) {
  const icons = {}
  for (const [file, svg] of Object.entries(files)) icons[file.match(/([^/]+)\.svg$/)[1]] = parseIcon(svg)
  return icons
}

export function createIcon(icons) {
  function Icon(props) {
    const icon = icons[props.name]
    return h("svg", { ...icon.attrs, innerHTML: icon.inner })
  }
  Icon.props = ["name"]
  return Icon
}

const icons = iconsFromFiles(files)
for (const [name, svg] of Object.entries(library)) icons[name] = libraryIcon(svg)

export default createIcon(icons)
