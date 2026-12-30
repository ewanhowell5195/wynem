export const root = "/dashboard"

export const pathTo = (...parts) => [root].concat(parts.filter(part => part)).join("/")
