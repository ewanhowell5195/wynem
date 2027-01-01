// dashboard pages have no file of their own, so only their root has a slash on Cloudflare
export const withSlash = path => path.startsWith("/dashboard/") ? path : path.replace(/^[^?#]*[^/?#](?=$|[?#])/, "$&/")
