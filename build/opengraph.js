import path from "node:path"
import fs from "node:fs"
import routes from "../src/legacy/routes.js"
import { pageTitle, categoryName, firstLine } from "../src/commands/names.js"
import { plainText } from "../src/commands/text.js"
import { data, parseCommands, pathToCategory, pathToCommand } from "../src/lib/commands.js"
import { toTitleCase } from "../src/lib/titles.js"

const template = fs.readFileSync("dist/index.html", "utf-8")

const escape = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
const readJSON = name => JSON.parse(fs.readFileSync(`public/assets/json/${name}.json`, "utf-8"))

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

function writeCategory(path, category) {
  writePage(pathToCategory(path), {
    title: pageTitle({ type: "category", path }),
    description: category.description ? plainText(firstLine(category.description)) : `View the commands in the ${categoryName(path.at(-1))} category`
  })
  for (const [id, child] of Object.entries(category.categories ?? {})) writeCategory(path.concat(id), child)
}

for (const route of routes) {
  if (route.meta) writePage(route.path.replace(/:.*/, ""), route.meta)
}

writePage("dashboard", { title: "Dashboard - Wynem", description: "Manage Wynem in your servers" })
writePage("colours", { title: "Colours - Wynem", description: "View a colour palette" })
writePage("privacy", { title: "Privacy Policy - Wynem", description: "View the Privacy Policy for Wynem" })
writePage("terms", { title: "Terms of Service - Wynem", description: "View the Terms of Service for Wynem" })
writePage("guides", { title: "Guides - Wynem", description: "Learn more about using Wynem" })
for (const { id, name, description } of JSON.parse(fs.readFileSync("content/guides.json", "utf-8"))) writePage(`guides/${id}`, { title: `${name} - Wynem`, description })

data.value = parseCommands(fs.readFileSync("public/assets/json/commands.json", "utf-8"))
writePage("commands", { title: pageTitle({ type: "home" }), description: "View all of Wynem's commands" })
writePage("commands/context", { title: pageTitle({ type: "context" }), description: "View the commands you can run by right-clicking a member or a message" })
for (const [id, category] of Object.entries(data.value.categories)) writeCategory([id], category)
for (const [id, command] of Object.entries(data.value.commands)) {
  writePage(pathToCommand(id), { title: pageTitle({ type: "command", id }), description: plainText(firstLine(command.description)) })
}

const features = readJSON("features")
for (const file of fs.readdirSync("public/assets/json/features")) {
  const id = path.basename(file, ".json")
  writePage(`features/${id}`, {
    title: `${readJSON(`features/${id}`).title ?? toTitleCase(id.replace(/-/g, " "))} - Wynem`,
    description: features.find(e => e.id === id).description
  })
}

console.log("Generated open graph")
