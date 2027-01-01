import { defineConfig } from "vite"
import vue from "@vitejs/plugin-vue"
import icons from "unplugin-icons/vite"
import browserOnly from "./build/browserOnly.js"
import content from "./build/content.js"
import embeds from "./build/embeds.js"

export default defineConfig({
  plugins: [browserOnly(), content(), embeds(), vue(), icons({ compiler: "raw" })],
  ssr: { noExternal: [/^easy-tooltips/, /^fluid-tabs/] },
  build: { manifest: true },
  server: {
    port: 8080,
    strictPort: true
  }
})
