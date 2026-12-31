import { members, scammer } from "./members.js"

const { ewan, cccode, annoying, unmoo, lianecx } = members

const folder = "/assets/images/home/chat"

const columns = ["1", "2", "3", "4", "5", "6", "7"]

const boardButtons = style => [columns.slice(0, 5), columns.slice(5)].map(labels => ({ type: "row", buttons: labels.map(label => ({ label, style })) }))

function board(move, description, style) {
  return {
    embed: { title: "Connect 4", description, image: `${folder}/connect4_${move}.webp` },
    rows: style ? boardButtons(style) : null
  }
}

const lianecxsTurn = move => board(move, `{{${lianecx.name}}}'s turn!`, "green")
const unmoosTurn = move => board(move, `{{${unmoo.name}}}'s turn!`, "red")

const file = (name, details) => ({ components: [{ type: "container", components: [{ type: "image", url: `${folder}/${name}.webp` }, `-# ${details}`] }] })

export const script = [
  {
    member: lianecx,
    command: "utility translate",
    options: [["message", "Bonjour tout le monde, bienvenue sur le serveur !"]],
    reply: {
      embed: {
        title: "Translation",
        description: "Hello everyone, welcome to the server!",
        fields: [["To", "English - `[en]`", true], ["From", "French - `[fr]`", true]]
      }
    }
  },
  {
    member: cccode,
    text: `e!timeout {{${scammer}}} 1h Posting scam links`,
    reply: {
      embed: {
        author: ["Member timed out", "/assets/images/icons/speaker_red.webp"],
        description: `{{${scammer}}} has been timed out`,
        fields: [["Length", "01:00:00"], ["Reason", "Posting scam links"], ["Total timeouts", "1"]]
      }
    }
  },
  {
    member: ewan,
    command: "utility colour",
    options: [["colour", "#FF7F50"]],
    reply: {
      embed: {
        author: ["Colour preview", "/assets/images/icons/palette.webp"],
        thumbnail: `${folder}/colour.webp`,
        colour: "#FF7F50",
        fields: [
          ["Hex", "`#FF7F50`", true],
          ["RGB", "`255, 127, 80`", true],
          ["RGB Float", "`1, 0.498, 0.314`", true],
          ["HSL", "`16.114, 100, 65.686`", true],
          ["CMYK", "`0, 50.196, 68.627, 0`", true],
          ["ANSI256", "`210`", true],
          ["Name", "Coral", true]
        ]
      },
      rows: [{ type: "row", buttons: [{ label: "Change colour", emoji: "pencil" }] }]
    }
  },
  {
    member: unmoo,
    text: `e!connect4 {{${lianecx.name}}}`,
    reply: lianecxsTurn(0),
    edits: [unmoosTurn(5), lianecxsTurn(10), unmoosTurn(13), lianecxsTurn(16), board(17, `{{${lianecx.name}}} wins!`)]
  },
  {
    member: annoying,
    command: "imageutility makeqrcode",
    options: [["text", "https://wynem.com/"]],
    reply: file("qrcode", "qrcode.png - 140x140 - 1.2 KB")
  },
  {
    member: cccode,
    text: "e!mctitle Wynem",
    reply: file("title", "minecraft_title.png - 2048x531 - 42.4 KB")
  },
  {
    member: ewan,
    command: "minecraft resourcepacks texture",
    options: [["texture", "diamond_ore"]],
    reply: {
      embed: {
        title: "diamond_ore.png",
        fields: [["Version", "`26.3`", true], ["Resolution", "`16x16`", true], ["File location", "`/assets/minecraft/textures/block/diamond_ore.png`"]],
        thumbnail: `${folder}/diamond_ore.webp`,
        image: `${folder}/diamond_ore_scaled.webp`
      },
      pixelated: true
    }
  }
]

const urls = reply => [reply.embed?.image, reply.embed?.thumbnail].concat((reply.components ?? []).flatMap(item => item.components).map(item => item.url)).filter(Boolean)

export const images = script.flatMap(step => [step.reply].concat(step.edits ?? []).flatMap(urls))
