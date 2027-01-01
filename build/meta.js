import fs from "node:fs"
import { categoryIcon, categoryName, contextCommands, firstLine, pageTitle } from "../src/commands/names.js"
import { plainText } from "../src/commands/text.js"
import { featureColour, linkLabel, pathToFeature } from "../src/features/names.js"
import { homeTitle, links } from "../src/frame/links.js"
import { data, findCategory, findPage, listCommands, parseCommands, pathToCategory, pathToCommand } from "../src/lib/commands.js"
import { escape } from "../src/lib/messages.js"
import { withSlash } from "../src/lib/paths.js"
import { readJSON } from "./json.js"
import { structuredData } from "./structuredData.js"

export const origin = "https://wynem.com"
const logo = "logo/logo.webp"
const metaBlock = /<title>[^]*?<meta name="theme-color"[^>]*>/
const noindex = `<meta name="robots" content="noindex">`
const analyticsScript = /\s*<script[^>]*googletagmanager[^>]*><\/script>/

const button = ({ label, href, to }, name = label) => ({ label: name, url: href ?? to })

const colours = Object.fromEntries(Array.from(fs.readFileSync("src/kit/tokens.styl", "utf-8").matchAll(/--ui-(\w+): (#[0-9A-F]{6})$/gm), ([, name, hex]) => [name, hex]))

data.value = parseCommands(fs.readFileSync("public/assets/json/commands.json", "utf-8"))

const pages = {
  "/": {
    title: "Wynem",
    pageTitle: homeTitle,
    description: "Wynem is a multipurpose Discord bot, covering moderation, image editing, Minecraft, games, and a lot more!",
    buttons: [button(links.invite), button(links.features), button(links.commands)]
  },
  "/features": {
    title: "Features",
    description: "See what Wynem can do in your server, including moderation, tickets, custom commands, image editing, and Minecraft tools",
    icon: "star",
    image: "embeds/features.webp"
  },
  "/guides": { title: "Guides", description: "Learn how to get started with Wynem, and how to use placeholders, durations, and custom code", icon: "document" },
  "/dashboard": { title: "Dashboard", description: "Manage Wynem in your servers", icon: "settings", hidden: true },
  "/colours": { title: "Colours", description: "View a colour palette", icon: "palette", buttons: [{ label: "View the palette command", url: pathToCommand("palette") }], hidden: true },
  "/contact": { title: "Contact", description: "Get help with Wynem, report a bug, or suggest something new", icon: "mail", buttons: [button(links.contact, "Open"), button(links.discord)] },
  "/privacy": { title: "Privacy Policy", description: "View the Privacy Policy for Wynem", icon: "document" },
  "/terms": { title: "Terms of Service", description: "View the Terms of Service for Wynem", icon: "document" },
  "/embed/chat": { pageTitle: "Chat - Wynem", embed: true }
}

export const missing = { pageTitle: "Page not found - Wynem", missing: true }

const sections = {
  features: ["Features", "/features/"],
  guides: ["Guides", "/guides/"],
  commands: ["Commands", "/commands/"]
}

function featurePage(id) {
  const feature = readJSON("content/features.json").find(feature => feature.id === id)
  if (!feature) return
  const { link } = readJSON(`content/features/${id}.json`)
  return {
    title: feature.name,
    parents: [sections.features],
    description: feature.description,
    icon: feature.icon,
    colour: featureColour(feature),
    image: `embeds/features/${id}.webp`,
    buttons: [{ label: "Open", url: pathToFeature(id) }, { label: linkLabel(link), url: link.to }]
  }
}

function guidePage(id) {
  const guide = readJSON("content/guides.json").find(guide => guide.id === id)
  return guide && { title: guide.name, parents: [sections.guides], description: guide.description, icon: guide.icon }
}

const categoryParents = path => [sections.commands].concat(path.map((id, i) => [categoryName(id), withSlash(pathToCategory(path.slice(0, i + 1)))]))

function describeCategory(name, category) {
  const categories = Object.keys(category.categories ?? {}).map(categoryName)
  const names = (categories.length < 3 ? listCommands(category) : categories).slice(0, 3)
  return `View the commands in the ${name} category, including ${new Intl.ListFormat("en").format(names)}`
}

function commandPage(id) {
  const { description, category, slash, prefix } = data.value.commands[id]
  const ways = [slash && `\`/${slash}\``, prefix && `\`e!${prefix}\``].filter(Boolean)
  return { title: id, parents: categoryParents(category), description: firstLine(description), note: ways.join(" or "), icon: categoryIcon(category[0]) }
}

function commandsPage(pathname) {
  const page = findPage(pathname.slice("/commands".length))
  if (page.redirect !== undefined || !page.type) return
  const meta = {
    home: () => ({ title: "Commands", description: "View all of Wynem's commands, covering moderation, images, games, Minecraft, and a lot more", icon: links.commands.icon }),
    context: () => ({ title: contextCommands.name, parents: [sections.commands], description: "View the commands you can run by right-clicking a member or a message", icon: contextCommands.icon }),
    category() {
      const name = categoryName(page.path.at(-1))
      const category = findCategory(page.path)
      return { title: name, parents: categoryParents(page.path.slice(0, -1)), description: firstLine(category.description) ?? describeCategory(name, category), icon: categoryIcon(page.path[0]) }
    },
    command: () => commandPage(page.id)
  }[page.type]()
  return Object.assign(meta, { pageTitle: pageTitle(page) })
}

export function resolvePage(pathname) {
  pathname = pathname.replace(/(.)\/$/, "$1")
  const [, type, id] = pathname.match(/^\/(features|guides)\/([^/]+)$/) ?? []
  const page = pages[pathname] ?? (type === "features" ? featurePage(id) : type === "guides" ? guidePage(id) : /^\/commands(\/|$)/.test(pathname) ? commandsPage(pathname) : undefined)
  if (!page || page.embed) return page
  const thumbnail = page.icon ? `embeds/${page.colour ?? "blue"}_${page.icon}.webp` : logo
  for (const image of [thumbnail].concat(page.image ?? [])) {
    if (!fs.existsSync(`public/assets/images/${image}`)) throw new Error(`The embed for ${pathname} needs public/assets/images/${image}`)
  }
  return Object.assign({ pageTitle: `${page.title} - Wynem`, buttons: [{ label: "Open", url: pathname }] }, page, {
    path: withSlash(pathname),
    thumbnail,
    colour: colours[page.colour ?? "blue"]
  })
}

function listCategories(categories, parents = []) {
  return Object.entries(categories).flatMap(([id, category]) => [pathToCategory(parents.concat(id))].concat(listCategories(category.categories ?? {}, parents.concat(id))))
}

export function listPages() {
  const content = ["features", "guides"].flatMap(folder => readJSON(`content/${folder}.json`).map(({ id }) => `/${folder}/${id}`))
  return Object.keys(pages).concat(content, "/commands", contextCommands.path, listCategories(data.value.categories), Object.keys(data.value.commands).map(pathToCommand))
}

export function listOldPages() {
  const commands = Object.entries(data.value.commands).flatMap(([id, { category, slash, context }]) => [
    ["prefix"].concat(category, id),
    slash && ["slash"].concat(slash.split(" ")),
    context && ["context", context.type, context.name.toLowerCase().replaceAll(" ", "-")]
  ])
  const groups = Object.values(data.value.commands).flatMap(({ slash }) => slash?.includes(" ") ? [["slash"].concat(slash.split(" ").slice(0, -1))] : [])
  const categories = listCategories(data.value.categories).map(path => ["prefix"].concat(path.split("/").slice(2)))
  const old = new Set(commands.concat(groups, categories).filter(Boolean).map(parts => parts.join("/")))
  return Array.from(old, path => [`/commands/${path}/`, withSlash(findPage(path).redirect)])
}

function componentEmbed({ title, description, note, thumbnail, image, buttons, colour }, base) {
  const media = file => ({ media: { url: `${base}/assets/images/${file}` } })
  const text = [`## ${title}\n${description}`].concat(note ?? []).map(content => ({ type: 10, content }))
  const components = [{ type: 9, components: text, accessory: Object.assign({ type: 11 }, media(thumbnail)) }]
  if (image) components.push({ type: 12, items: [media(image)] })
  components.push({ type: 1, components: buttons.map(({ label, url }) => ({ type: 2, style: 5, label, url: url.startsWith("/") ? base + withSlash(url) : url })) })
  const json = JSON.stringify({ component: { type: 17, accent_color: parseInt(colour.slice(1), 16), components } }).replace(/</g, "\\u003c")
  if (Buffer.byteLength(json) > 3000) throw new Error(`The embed for "${title}" is ${Buffer.byteLength(json)} bytes, over Discord's 3000 byte limit`)
  return json
}

function renderEmbed(template, page) {
  if (!analyticsScript.test(template)) throw new Error("index.html has no analytics script to remove")
  return template.replace(analyticsScript, "").replace(metaBlock, () => `<title>${escape(page.pageTitle)}</title>\n    <meta name="color-scheme" content="dark">\n    ${noindex}`)
}

export function renderPage(template, page, base = origin) {
  if (!metaBlock.test(template)) throw new Error("index.html has no title and theme-color tags to replace")
  if (page.embed) return renderEmbed(template, page)
  if (page.missing) return template.replace(metaBlock, () => `<title>${page.pageTitle}</title>\n    ${noindex}`)
  const image = `${base}/assets/images/${page.image ?? page.thumbnail}`
  const description = escape(plainText(page.description).replace(/\n/g, " "))
  const data = structuredData(origin, page)
  const tags = [
    `<title>${escape(page.pageTitle)}</title>`,
    `<link rel="icon" type="image/webp" sizes="16x16" href="/assets/images/logo/logo_16.webp">`,
    `<link rel="icon" type="image/webp" sizes="32x32" href="/assets/images/logo/logo_32.webp">`,
    `<link rel="canonical" href="${origin}${page.path}">`,
    `<meta name="description" content="${description}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="Wynem">`,
    `<meta property="og:locale" content="en_GB">`,
    `<meta property="og:url" content="${origin}${page.path}">`,
    `<meta property="og:title" content="${escape(page.pageTitle)}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:image" content="${image}">`,
    `<meta name="twitter:card" content="${page.image ? "summary_large_image" : "summary"}">`,
    `<meta name="theme-color" content="${page.colour}">`,
    `<script id="discord:component-embed" type="application/json">${componentEmbed(page, base)}</script>`
  ]
  if (page.hidden) tags.push(noindex)
  if (data) tags.push(`<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": data }).replace(/</g, "\\u003c")}</script>`)
  return template.replace(metaBlock, () => tags.join("\n    "))
}
