export const links = {
  home: { label: "Home", icon: "home", to: "/" },
  features: { label: "Features", icon: "star", to: "/features" },
  commands: { label: "Commands", icon: "slash", to: "/commands" },
  guides: { label: "Guides", icon: "document", to: "/guides" },
  dashboard: { label: "Dashboard", icon: "settings", to: "/dashboard" },
  invite: { label: "Invite Wynem", icon: "invite", href: "https://invite.wynem.com/", outside: true, invite: true },
  discord: { label: "Discord server", icon: "discord", href: "https://discord.wynem.com/", outside: true },
  developer: { label: "Developer's website", icon: "code", href: "https://ewanhowell.com/", outside: true },
  twitter: { label: "Twitter", icon: "twitter", href: "https://twitter.com/WynemBot", outside: true },
  bluesky: { label: "Bluesky", icon: "bluesky", href: "https://bsky.app/profile/wynem.com", outside: true },
  donate: { label: "Donate", href: "https://ko-fi.com/ewanhowell", outside: true },
  contact: { label: "Contact", to: "/contact" },
  privacy: { label: "Privacy", to: "/privacy" },
  terms: { label: "Terms", to: "/terms" }
}

export const homeTitle = "Wynem - A Multipurpose Discord Bot"

export const main = [links.features, links.commands, links.guides, links.dashboard]
export const extras = [links.developer, links.twitter, links.bluesky]
export const socials = [links.discord, links.twitter, links.bluesky]

export const isCurrent = (link, path) => !!link.to && (path === link.to || path.startsWith(`${link.to}/`))
