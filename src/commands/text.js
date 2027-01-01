import { data, pathToCommand } from "../lib/commands.js"
import { escape } from "../lib/messages.js"
import { withSlash } from "../lib/paths.js"

const inlines = /`([^`]+)`|\*\*(.+?)\*\*|\[([^\]]+)\]\((https?:[^)\s]+)\)|&quot;(\w+)&quot;(?= command)/g

const code = text => `<code class="ui-code">${text}</code>`

function formatInline(text) {
  return text.replace(inlines, (source, literal, bold, label, url, command) => {
    if (literal) return code(literal)
    if (bold) return `<strong>${formatInline(bold)}</strong>`
    if (url) return `<a href="${url}" target="_blank" rel="noopener">${label}</a>`
    return Object.hasOwn(data.value.commands, command) ? `<a href="${withSlash(pathToCommand(command))}">${code(command)}</a>` : source
  })
}

function formatParagraph(text) {
  const blocks = []
  for (const line of text.split("\n")) {
    const item = line.match(/^- (.+)/)?.[1]
    const list = item !== undefined
    if (blocks.at(-1)?.list !== list) blocks.push({ list, lines: [] })
    blocks.at(-1).lines.push(formatInline(item ?? line))
  }
  return blocks.map(({ list, lines }) => list ? `<ul>${lines.map(line => `<li>${line}</li>`).join("")}</ul>` : `<p>${lines.join("<br>")}</p>`).join("")
}

function formatCode(text) {
  const lines = text.trim().split("\n")
  return `<pre${lines.length > 20 ? ' class="long"' : ""}>${escape(lines.join("\n"))}</pre>`
}

export function formatText(text) {
  return text.split(/```(?:[a-z]+\n)?([^]*?)```/).map((part, i) => i % 2 ? formatCode(part) : escape(part.trim()).split(/\n{2,}/).filter(Boolean).map(formatParagraph).join("")).join("")
}

export const plainText = text => text.replace(/`|\*\*/g, "")
