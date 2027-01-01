import fs from "node:fs"
import path from "node:path"
import { escape } from "../src/lib/messages.js"
import { withSlash } from "../src/lib/paths.js"
import { readJSON } from "./json.js"

const messages = ["embed", "components", "message", "modal"]
const layouts = [undefined, "narrow", "stacked", "grid"]
const groups = ["columns", "tabs"]
const pictures = ["compare", "pictures", "steps"]

function formatText(text) {
  return escape(text).replace(/`([^`]+)`|\*\*(.+?)\*\*|\[([^\]]+)\]\((\S+?)\)/g, (_, code, bold, label, url) => {
    if (code) return `<code class="ui-code">${code}</code>`
    if (bold) return `<strong>${bold}</strong>`
    return url.startsWith("/") ? `<a href="${withSlash(url)}">${label}</a>` : `<a href="${url}" target="_blank" rel="noopener">${label}</a>`
  })
}

function buildBlock(block) {
  if (typeof block === "string") return { type: "text", html: formatText(block) }
  if (messages.includes(block.type) || pictures.includes(block.type)) return block
  if (groups.includes(block.type)) return Object.assign({}, block, { items: block.items.map(buildSection) })
  if (block.type === "heading") return { type: "heading", html: formatText(block.text) }
  if (block.type === "code") return { type: "code", code: block.code.join("\n") }
  if (block.type === "list") {
    if (!layouts.includes(block.layout)) throw new Error(`Unknown list layout "${block.layout}"`)
    return Object.assign({}, block, { items: block.items.map(item => item.map(formatText)) })
  }
  throw new Error(`Unknown block type "${block.type}"`)
}

const buildSection = ({ text, content, ...section }) => Object.assign(section, { text: text.map(buildBlock), content: content.map(buildBlock) })

function buildGuide({ intro, sections }) {
  return {
    intro: intro.map(buildBlock),
    sections: sections.map(({ id, name, content }) => ({ id, name, content: content.map(buildBlock) }))
  }
}

const buildFeature = ({ demo, sections, ...feature }) => Object.assign(feature, { demo: [].concat(demo), sections: sections.map(buildSection) })

function buildGuideList(guides) {
  return guides.map(({ preview, ...guide }) => {
    const file = path.resolve(`content/guides/${guide.id}.json`)
    this.addWatchFile(file)
    const { sections } = readJSON(file)
    return Object.assign(guide, { preview: preview.map(buildBlock), sections: sections.map(({ id, name }) => ({ id, name })) })
  })
}

const builders = { "guides.json": buildGuideList, guides: buildGuide, features: buildFeature }

function checkIndex(name) {
  const ids = readJSON(`content/${name}.json`).map(({ id }) => id)
  const files = fs.readdirSync(`content/${name}`).map(file => path.basename(file, ".json"))
  const missing = ids.filter(id => !files.includes(id))
  const unlisted = files.filter(file => !ids.includes(file))
  if (missing.length) throw new Error(`content/${name}.json lists pages without a file: ${missing.join(", ")}`)
  if (unlisted.length) throw new Error(`content/${name}.json does not list: ${unlisted.join(", ")}`)
}

function checkCommands() {
  const { commands } = readJSON("public/assets/json/commands.json")
  for (const file of fs.readdirSync("content/features")) {
    const { commandList } = readJSON(`content/features/${file}`)
    const unknown = commandList.commands.filter(id => !Object.hasOwn(commands, id))
    if (unknown.length) throw new Error(`content/features/${file} lists unknown commands: ${unknown.join(", ")}`)
  }
}

export default function content() {
  return {
    name: "content",
    enforce: "pre",
    buildStart() {
      checkIndex("guides")
      checkIndex("features")
      checkCommands()
    },
    transform: {
      filter: { id: /\/content\/(guides\.json|(guides|features)\/[^/]+\.json)$/ },
      handler(text, id) {
        const build = builders[path.basename(id)] ?? builders[path.basename(path.dirname(id))]
        return { code: JSON.stringify(build.call(this, JSON.parse(text))), map: null }
      }
    }
  }
}
