import path from "node:path"
import fs from "node:fs"
import { listPages, renderPage, resolvePage } from "./meta.js"
import { prerender } from "./prerender.js"

const template = fs.readFileSync("dist/index.html", "utf-8")
const pages = listPages()
const prerendered = await prerender(template, pages.filter(page => page !== "/dashboard"))

for (const page of pages) {
  const dir = path.join("dist", page)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, "index.html"), renderPage(prerendered[page] ?? template, resolvePage(page)), "utf-8")
}

console.log("Generated pages")
