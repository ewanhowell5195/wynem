import { withSlash } from "./paths.js"

export function parseString(str) {
  return str.replace(/```(?:[a-z]*\n)?((?:.|\n)+?)```\n?/g, (_, code) => `<div class="codeblock">${code.replace(/`/g, "´").replaceAll("[", "&#91;").trim()}</div>`)
            .replace(/`((?:.|\n)+?)`/g, (_, code) => `<code class="inline-code">${code.replaceAll("[", "&#91;")}</code>`)
            .replace(/´/g, "`")
            .replace(/<@&(.+?)>/g, '<span class="ping role">@$1</span>')
            .replace(/<([@#].+?)>/g, '<span class="ping">$1</span>')
            .replace(/<:(\/.+?)>/g, (s, m) => `<a class="ping" href="/commands/slash${m.replace(/\s/g, "/")}">${m}</a>`)
            .replace(/<:(.+?):>/g, '<img class="emoji" src="/assets/images/emojis/$1.webp" alt="$1" />')
            .replace(/<t:(.+?)>/g, '<span class="timestamp">$1</span>')
            .replace(/\*\*((?:.|\n)+?)\*\*/g, "<strong>$1</strong>")
            .replace(/^>\s/gm, '<span class="listbar"></span>')
            .replace(/^(###|##|#|-#)\s(.*)\n?/gm, (m, marker, text) => `<span class="${{ "###": "heading3", "##": "heading2", "#": "heading1", "-#": "small" }[marker]}">${text}</span>`)
            .replace(/<(code|div) class="[^"]*">[^]*?<\/\1>|\[([^\[\]]+?)\]\((.+?)\)|https?:\/\/[^\s<>]*[^\s<>.,:;"')\]]/g, (m, tag, s = m, l = m) => {
              if (tag) return m
              if (l.startsWith("/")) return `<a class="anchor" href="${withSlash(l)}">${s}</a>`
              return `<a class="anchor" href="${l}" target="_blank">${s}</a>`
            })
}
