import path from "node:path"
import fs from "node:fs"
import routes from "../src/legacy/routes.js"
import { toTitleCase } from "../src/legacy/lib/titles.js"

const template = fs.readFileSync("dist/index.html", "utf-8")

const escape = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
const readJSON = name => JSON.parse(fs.readFileSync(`public/assets/json/${name}.json`, "utf-8"))
const firstSection = description => Array.isArray(description) ? description[0] : description.split("``````")[0]

function writePage(dir, { title, description }) {
  const values = {
    title: escape(title),
    description: escape(description.replace(/\n/g, " "))
  }
  const html = template
    .replace(/(?<=<title>)(?=<\/title>)/, () => values.title)
    .replace(/(?<=<meta property="og:(title|description)" content=")[^"]*/g, (m, name) => values[name])
  fs.mkdirSync(path.join("dist", dir), { recursive: true })
  fs.writeFileSync(path.join("dist", dir, "index.html"), html, "utf-8")
}

function writeCategory(dir, name, category) {
  writePage(dir, {
    title: `${toTitleCase(name)} - Commands - Wynem`,
    description: category.description ? firstSection(category.description) : `View the commands in the ${toTitleCase(name)} category`
  })
  for (const [id, command] of Object.entries(category.commands ?? {})) {
    writePage(`${dir}/${id}`, {
      title: `${id.includes("-") ? toTitleCase(id.replace(/-/g, " ")) : id} - Commands - Wynem`,
      description: firstSection(command.description)
    })
  }
  for (const [id, subcategory] of Object.entries(category.categories ?? {})) writeCategory(`${dir}/${id}`, id, subcategory)
}

for (const route of routes) {
  if (route.meta) writePage(route.path.replace(/:.*/, ""), route.meta)
}

writePage("dashboard", { title: "Dashboard - Wynem", description: "Manage Wynem in your servers" })

writeCategory("commands", "commands", readJSON("commands"))

const features = readJSON("features")
for (const file of fs.readdirSync("public/assets/json/features")) {
  const id = path.basename(file, ".json")
  writePage(`features/${id}`, {
    title: `${readJSON(`features/${id}`).title ?? toTitleCase(id.replace(/-/g, " "))} - Wynem`,
    description: features.find(e => e.id === id).description
  })
}

console.log("Generated open graph")
