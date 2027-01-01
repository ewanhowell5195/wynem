import { escape } from "../src/lib/messages.js"

export function sitemap(urls) {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(url => `  <url>\n    <loc>${escape(url)}</loc>\n  </url>`).join("\n")}\n</urlset>\n`
}
