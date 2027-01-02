import path from "node:path"
import fs from "node:fs"
import { listPages, missing, origin, renderPage, resolvePage } from "./meta.js"
import { prerender } from "./prerender.js"
import { sitemap } from "./sitemap.js"

const template = fs.readFileSync("dist/index.html", "utf-8")
const pages = listPages()
const prerendered = await prerender(template, pages.filter(page => page !== "/dashboard"))

for (const page of pages) {
  const dir = path.join("dist", page)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, "index.html"), renderPage(prerendered[page] ?? template, resolvePage(page)), "utf-8")
}

const listed = pages.map(resolvePage).filter(page => page.path && !page.hidden)
fs.writeFileSync("dist/sitemap.xml", sitemap(listed.map(page => origin + page.path)))
fs.writeFileSync("dist/404.html", renderPage(template, missing))

console.log("Generated pages")
