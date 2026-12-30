import { createIcon, iconsFromFiles } from "../components/Icon.js"

export default createIcon(iconsFromFiles(import.meta.glob("./icons/*.svg", { query: "?raw", import: "default", eager: true })))
