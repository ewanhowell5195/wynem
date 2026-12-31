import fs from "node:fs"

export const readJSON = file => JSON.parse(fs.readFileSync(file, "utf-8"))
