const colours = { "Moderation": "red", "Server setup": "blue", "Messages": "green", "Images": "pink", "Minecraft": "amber" }

export const featureColour = feature => colours[feature.category]

export const pathToFeature = id => `/features/${id}`

export const linkLabel = link => link.label ?? "Set up in the dashboard"
