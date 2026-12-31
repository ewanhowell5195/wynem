export const categories = [
  {
    id: "moderation",
    name: "Moderation",
    icon: "shield",
    to: "/commands/moderation",
    text: "Warn, time out, kick, and ban members, and keep records of your moderation actions."
  },
  {
    id: "images",
    name: "Image editing",
    icon: "image",
    to: "/commands/images",
    text: "Resize images, add text, merge multiple images, and much more!"
  },
  {
    id: "server",
    name: "Server setup",
    icon: "settings",
    to: "/features",
    text: "Tickets, button roles, join messages, a starboard, and more for your server."
  },
  {
    id: "utility",
    name: "Utilities",
    icon: "build",
    to: "/commands/utility",
    text: "A translator, a colour previewer, an embed builder, and other useful utilities."
  },
  {
    id: "fun",
    name: "Fun and games",
    icon: "game",
    to: "/commands/fun",
    text: "Play Connect 4, hangman, and other games with your friends."
  },
  {
    id: "minecraft",
    name: "Minecraft",
    icon: "cube",
    to: "/commands/minecraft",
    text: "View player skins and capes, get any texture from the game, render models in 3D, and more!"
  }
]

export const settings = [
  { key: "logs", label: "Logs", description: "Keep a record of everything that happens in your server.", on: true },
  { key: "join", label: "Join messages", description: "Welcome new members when they join.", on: true },
  { key: "quoting", label: "Message quoting", description: "Quote a message whenever its link is sent.", on: false },
  { key: "cleanup", label: "Voice chat cleanup", description: "Delete messages in a voice channel's chat while nobody is in it.", on: true }
]

export const images = {
  skin: "/assets/images/home/steve.webp",
  fjord: "/assets/images/home/fjord.webp",
  fjordGreyscale: "/assets/images/home/fjord_greyscale.webp",
  canyon: "/assets/images/home/canyon.webp",
  waterfall: "/assets/images/home/waterfall.webp"
}
