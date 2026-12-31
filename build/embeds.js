import fs from "node:fs"
import { renderPage, resolvePage } from "./meta.js"

export default function embeds() {
  return {
    name: "embeds",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        try {
          const { pathname } = new URL(req.url, "http://localhost")
          const page = req.method === "GET" && resolvePage(pathname)
          if (!page) return next()
          const html = await server.transformIndexHtml(req.url, fs.readFileSync("index.html", "utf-8"))
          res.setHeader("Content-Type", "text/html")
          res.end(renderPage(html, page, `${req.headers["x-forwarded-proto"] ?? "http"}://${req.headers["x-forwarded-host"] ?? req.headers.host}`))
        } catch (error) {
          next(error)
        }
      })
    }
  }
}
