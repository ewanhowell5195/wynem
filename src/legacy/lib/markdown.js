import { commands, findCommand } from "./commands.js"

export function parseString(str) {
  return str.replace(/<command:(.+?)\|(.+?)>/g, '<code class="command prefix">e!$1</code><code class="command slash">/$2</code>')
            .replace(/<commandlink:(.+?)\|(.+?)\|(.+?)>/g, (m, prefixName, slashPath, label) => {
              const path = commands && findCommand(commands.categories.prefix, prefixName)
              const prefixHref = path ? `/commands/prefix/${path.join("/")}` : "/commands/prefix"
              return `<a class="command prefix" href="${prefixHref}">${label}</a><a class="command slash" href="/commands/slash/${slashPath.replace(/\s/g, "/")}">${label}</a>`
            })
            .replace(/```(?:[a-z]*\n)?((?:.|\n)+?)```\n?/g, (_, code) => `<div class="codeblock">${code.replace(/`/g, "´").trim()}</div>`)
            .replace(/`((?:.|\n)+?)`/g, '<code class="inline-code">$1</code>')
            .replace(/´/g, "`")
            .replace(/<@&(.+?)>/g, '<span class="ping role">@$1</span>')
            .replace(/<([@#].+?)>/g, '<span class="ping">$1</span>')
            .replace(/<:(\/.+?)>/g, (s, m) => `<a class="ping" href="/commands/slash${m.replace(/\s/g, "/")}">${m}</a>`)
            .replace(/<:(.+?):>/g, '<img class="emoji" src="/assets/images/emojis/$1.webp" />')
            .replace(/<t:(.+?)>/g, '<span class="timestamp">$1</span>')
            .replace(/\*\*((?:.|\n)+?)\*\*/g, "<strong>$1</strong>")
            .replace(/^>\s/gm, '<span class="listbar"></span>')
            .replace(/^(###|##|#|-#)\s(.*)\n?/gm, (m, marker, text) => `<span class="${{ "###": "heading3", "##": "heading2", "#": "heading1", "-#": "small" }[marker]}">${text}</span>`)
            .replace(/\[([^\[\]]+?)\]\((.+?)\)/g, (m, s, l) => {
              if (l.startsWith("/")) return `<a class="anchor" href="${l}">${s}</a>`
              return `<a class="anchor" href="${l}" target="_blank">${s}</a>`
            })
}
