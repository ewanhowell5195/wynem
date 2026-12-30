import { toTitleCase } from "../lib/titles.js"

const categories = {
  bot: "Bot",
  autoresponses: "Auto-responses",
  commands: "Commands",
  commandaliases: "Command aliases",
  customcommands: "Custom commands",
  personalcommands: "Personal commands",
  prefixes: "Prefixes",
  fun: "Fun",
  games: "Games",
  images: "Images",
  creation: "Creation",
  drawing: "Drawing",
  filters: "Filters",
  blurs: "Blurs",
  gifs: "GIFs",
  imagefun: "Image fun",
  avatars: "Avatars",
  compositing: "Compositing",
  distortions: "Distortions",
  faces: "Faces",
  memes: "Memes",
  overlays: "Overlays",
  texts: "Text",
  imageutility: "Image utilities",
  manipulation: "Manipulation",
  mirroring: "Mirroring",
  minecraft: "Minecraft",
  resourcepacks: "Resource packs",
  skins: "Skins",
  moderation: "Moderation",
  bans: "Bans",
  blockedemojis: "Blocked emojis",
  modpings: "Moderator pings",
  server: "Server",
  artchives: "Artchives",
  channel: "Channels",
  starboards: "Starboards",
  emojis: "Emojis",
  faqs: "FAQs",
  issuetracker: "Issue tracker",
  joinmessages: "Join messages",
  logs: "Logs",
  roles: "Roles",
  rules: "Rules",
  serverinvites: "Server invites",
  serversettings: "Server settings",
  tickets: "Tickets",
  user: "Users",
  utility: "Utilities",
  reminders: "Reminders",
  voice: "Voice"
}

const icons = {
  bot: "wynem",
  fun: "game",
  images: "image",
  minecraft: "cube",
  moderation: "shield",
  server: "settings",
  user: "person",
  utility: "build",
  voice: "volume"
}

const permissions = {
  "Manage Guild": "Manage Server",
  "Moderate Members": "Timeout Members",
  "Manage Emojis And Stickers": "Manage Expressions"
}

const typeIcons = {
  Text: "text",
  Image: "image",
  Integer: "number",
  Number: "number",
  "Number Or Percentage": "percent",
  Member: "person",
  "Server Member": "person",
  Colour: "palette",
  Boolean: "toggle",
  Channel: "tag",
  Role: "role",
  "Minecraft Username": "account",
  "Minecraft Version": "cube",
  Url: "link",
  Attachment: "attachment",
  Language: "translate",
  Command: "slash",
  "Custom Command": "slash",
  Duration: "timer",
  Emoji: "smile",
  "Unicode Emoji": "smile",
  "Server Emoji": "smile"
}

export const contextCommands = { name: "Right-click commands", icon: "menu", path: "/commands/context" }

export const categoryName = id => categories[id] ?? toTitleCase(id)

export const categoryIcon = id => icons[id] ?? "slash"

export const permissionName = permission => permissions[permission] ?? permission

export const typeIcon = type => typeIcons[type]

export const firstLine = description => [description].flat()[0]

export function pageTitle(page) {
  const name = { command: page.id, category: page.path && categoryName(page.path.at(-1)), context: contextCommands.name }[page.type]
  return `${name ? `${name} - ` : ""}Commands - Wynem`
}
