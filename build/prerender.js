import fs from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"
import { build } from "vite"
import { readJSON } from "./json.js"

const serverFolder = path.resolve("node_modules/.prerender")
const commandsFile = "assets/json/commands.json"
const root = `<div id="app"></div>`

// Cloudflare serves the home page for addresses without a page of their own, and homeRedirect in src/router.js moves the old ?query addresses
const hideElsewhere = `<script>if (location.pathname !== "/" || /[?&](commands|features|privacy|cem)/.test(location.search)) document.documentElement.classList.add("elsewhere")</script>
    <style>.elsewhere .prerendered { display: none }</style>`

function listFiles(manifest, entries) {
  const files = new Set()
  const seen = new Set()
  // matches the order Vite adds a lazy page's stylesheets in, which decides which rules win
  function add(name) {
    if (seen.has(name)) return
    seen.add(name)
    const { file, imports = [], css = [] } = manifest[name]
    files.add(file)
    imports.forEach(add)
    css.forEach(file => files.add(file))
  }
  entries.forEach(add)
  return Array.from(files)
}

function lazyEntries(manifest, pathname, modules) {
  const extras = [`content${pathname}.json`].concat(pathname.startsWith("/commands") ? "src/commands/route.js" : [])
  return modules.concat(extras).filter(id => manifest[id]?.isDynamicEntry)
}

export async function prerender(template, pathnames) {
  if (!template.includes(root)) throw new Error("index.html has no empty app element to fill")
  await build({ logLevel: "warn", build: { ssr: "src/server.js", outDir: serverFolder, emptyOutDir: true, copyPublicDir: false, manifest: false } })
  const { render, setCommands } = await import(pathToFileURL(path.join(serverFolder, "server.js")))
  setCommands(fs.readFileSync(`public/${commandsFile}`, "utf-8"))
  const manifest = readJSON("dist/.vite/manifest.json")
  const pages = {}
  for (const pathname of pathnames) {
    const { html, modules } = await render(pathname === "/" ? pathname : `${pathname}/`)
    const tags = listFiles(manifest, lazyEntries(manifest, pathname, modules)).filter(file => !template.includes(`"/${file}"`)).map(file => file.endsWith(".css") ? `<link rel="stylesheet" crossorigin href="/${file}">` : `<link rel="modulepreload" crossorigin href="/${file}">`)
    if (/^\/(commands|features\/)/.test(pathname)) tags.push(`<link rel="preload" as="fetch" crossorigin href="/${commandsFile}">`)
    if (pathname === "/") tags.push(hideElsewhere)
    pages[pathname] = template.replace("</head>", () => `  ${tags.join("\n    ")}\n  </head>`).replace(root, () => `<div id="app"><div class="prerendered">${html}</div></div>`)
  }
  fs.rmSync(serverFolder, { recursive: true })
  fs.rmSync("dist/.vite", { recursive: true })
  return pages
}
