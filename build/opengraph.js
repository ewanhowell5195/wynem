import path from "node:path"
import fs from "node:fs"
import { listPages, renderPage, resolvePage } from "./meta.js"

const template = fs.readFileSync("dist/index.html", "utf-8")

for (const page of listPages()) {
  const dir = path.join("dist", page)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, "index.html"), renderPage(template, resolvePage(page)), "utf-8")
}

console.log("Generated open graph")
