const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }

export const escape = text => text.replace(/[&<>"]/g, char => entities[char])
const wrap = (tag, name) => ([, text], format) => `<${tag}${name ? ` class="${name}"` : ""}>${format(text)}</${tag}>`
const link = (url, html) => `<a class="anchor" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${html}</a>`

const headings = { "#": "heading1", "##": "heading2", "###": "heading3", "-#": "small" }

const rules = [
  [/```(?:[\w+#-]*\n)?([^]+?)```\n?/g, ([, code]) => `<div class="codeblock">${escape(code.trim())}</div>`],
  [/(`+)(.+?)\1(?!`)/gs, ([, , code]) => `<code class="inline-code">${escape(code)}</code>`],
  [/\\([^\w\s])/g, ([, char]) => escape(char)],
  [/^(#{1,3}|-#) +(.+)\n?/gm, (match, format) => `<span class="${headings[match[1]]}${match.index ? " spaced" : ""}">${format(match[2])}</span>`],
  [/^> (.*)/gm, ([, text], format) => `<span class="listbar"></span>${format(text)}`],
  [/^( *)[-*] (?=\S)/gm, ([, indent]) => `${indent}• `],
  [/\[([^[\]\n]+)\]\(<?(https?:\/\/[^\s<>)]+)>?\)/g, ([, text, url], format) => link(url, format(text))],
  [/<(https?:\/\/[^\s<>]+)>/g, ([, url]) => link(url, escape(url))],
  [/https?:\/\/[^\s<>]*[^\s<>.,:;"')\]*_~|]/g, ([url]) => link(url, escape(url))],
  [/<a?:(\w+):(\d+)>/g, ([, name, id]) => `<img class="emoji" src="https://cdn.discordapp.com/emojis/${id}.webp?size=48" alt=":${name}:">`],
  [/<@!?\d+>/g, () => '<span class="ping">@user</span>'],
  [/<#\d+>/g, () => '<span class="ping">#channel</span>'],
  [/<t:(\d{1,11})(?::\w)?>/g, ([, seconds]) => `<span class="timestamp">${new Date(seconds * 1000).toLocaleString()}</span>`],
  [/@(?:everyone|here)\b/g, ([ping]) => `<span class="ping">${ping}</span>`],
  [/\*\*(?=\S)([^]+?)\*\*(?!\*)/g, wrap("strong")],
  [/__(?=\S)([^]+?)__(?!_)/g, wrap("u")],
  [/~~(?=\S)([^]+?)~~/g, wrap("s")],
  [/\|\|(?=\S)([^]+?)\|\|/g, wrap("span", "spoiler")],
  [/\*(?=[^\s*])([^*]+?)\*/g, wrap("em")],
  [/(?<!\w)_(?=[^\s_])([^_]+?)_(?!\w)/g, wrap("em")]
]

export function parseMessage(text, placeholders = [], roles = {}) {
  const mentions = new Map(placeholders.map(placeholder => [placeholder.name, placeholder.mention ?? ""]))
  const all = [[/{{\s*(\w+)\s*}}/g, ([source, name]) => mentions.has(name) ? `<span class="ping">${mentions.get(name)}${name}</span>` : source], [/<@&(\d+)>/g, ([, id]) => `<span class="ping role">@${escape(roles[id] ?? "role")}</span>`]].concat(rules)

  function format(text) {
    let html = ""
    let index = 0
    const next = all.map(() => undefined)
    while (index < text.length) {
      let first
      for (const [i, [pattern, render]] of all.entries()) {
        if (next[i] === undefined || next[i]?.index < index) {
          pattern.lastIndex = index
          next[i] = pattern.exec(text)
        }
        if (next[i] && (!first || next[i].index < first.match.index)) first = { match: next[i], render }
      }
      if (!first) break
      html += escape(text.slice(index, first.match.index)) + first.render(first.match, format)
      index = first.match.index + first.match[0].length
    }
    return html + escape(text.slice(index))
  }

  return format(text)
}

export function findMedia(text) {
  return Array.from(text.matchAll(/https?:\/\/[^\s<>)]+?\.(?:(png|jpe?g|gif|webp)|mp4|webm|mov)(?:\?[^\s<>)]*)?(?=[\s)]|$)/gi)).map(([url, image]) => ({ url, image: !!image }))
}

export const toUrl = text => /^https?:\/\//i.test(text) ? text : `https://${text}`

export const isImageUrl = text => /^(https?:\/\/)?[^\s/]+\.[^\s/.]{2,}\/\S+$/i.test(text)
