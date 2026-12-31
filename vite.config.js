import { defineConfig } from "vite"
import vue from "@vitejs/plugin-vue"
import icons from "unplugin-icons/vite"
import content from "./build/content.js"
import embeds from "./build/embeds.js"

export default defineConfig({
  plugins: [content(), embeds(), vue(), icons({ compiler: "raw" })],
  server: {
    port: 8080,
    strictPort: true
  }
})
