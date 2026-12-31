const imgs = ["/assets/images/features/glados.webp", "/assets/images/logo/wynem_banner.webp", "/assets/images/logo/ewan_large.webp", "/assets/images/logo/logo.webp", "/assets/images/avatars/theannoying.webp"]

export const groups = [
  { title: "Full embed", blocks: [
    { type: "embed", data: {
      content: "Message content above the embed",
      author: ["Author name", "/assets/images/logo/logo.webp", "https://wynem.com"],
      title: "Embed title as a link",
      url: "https://wynem.com",
      description: "Normal **bold** `code` [link](https://wynem.com) <@Ewan> <#bot-testing> <t:6 minutes ago>\n# Heading 1\n## Heading 2\n### Heading 3\n-# Small subtext\n> Blockquote line\n```js\nconst code = true\n```",
      fields: [
        ["Field A", "Row 1 left"],
        ["Field B", "Row 1 right", true],
        ["Field C", "Row 2 left"],
        ["Field D", "Row 2 right", true],
        ["Full width field", "Not inline, spans the full width"]
      ],
      image: "/assets/images/features/glados.webp",
      thumbnail: "/assets/images/logo/logo.webp",
      footer: ["Footer text", "/assets/images/logo/logo.webp"],
      timestamp: "Today at 12:34"
    } }
  ] },
  { title: "Markdown", blocks: [
    { type: "embed", data: {
      description: "Role mention <@&Moderator>, emoji <:star:> and slash command <:/help>\n[Site link](/features) and [outside link](https://discord.com)"
    } }
  ] },
  { title: "Multiple embeds, colours, warning style", blocks: [
    { type: "embed", data: {
      embeds: [
        { title: "Second embed", description: "With a green colour", colour: "#43B481" },
        { description: "Third embed with a custom colour", colour: "#DD2E44" },
        { warning: true, description: "The warning confirm style\n\nAre you sure you want to continue?" }
      ],
      description: "First embed with the default colour"
    } }
  ] },
  { title: "Buttons", blocks: [
    { type: "embed", data: {
      description: "Every button style, hover them to see the hover states",
      buttons: [
        { label: "Primary", style: "blue" },
        { label: "Secondary" },
        { label: "Success", style: "green" },
        { label: "Danger", style: "red" },
        { label: "Link button", url: "https://wynem.com" }
      ]
    } },
    { type: "embed", data: {
      description: "Emoji, emoji only, and disabled buttons",
      buttons: [
        { label: "With emoji", emoji: "star" },
        { emoji: "star" },
        { label: "Disabled primary", style: "blue", disabled: true },
        { label: "Disabled secondary", disabled: true }
      ]
    } }
  ] },
  { title: "Selects", blocks: [
    { type: "embed", data: {
      description: "Every select type, click to open them",
      selects: [
        { placeholder: "String select", options: [
          { label: "Option A", description: "Description of option A", emoji: "star" },
          ["Option B", "Description of option B"],
          "Option C no description"
        ] },
        { placeholder: "Select a user", options: [
          { user: "Ewan", avatar: "/assets/images/logo/ewan.webp", username: "ewanhowell5195" },
          { user: "Wynem", avatar: "/assets/images/logo/logo.webp", username: "wynembot" }
        ] },
        { placeholder: "Select a role", options: [
          { role: "Admin", colour: "#D14949", members: 1 },
          { role: "Moderator", colour: "#5865F2", members: 4 },
          { role: "Member", colour: "#979AA4", members: 128 }
        ] },
        { placeholder: "Select a channel", options: [
          { channel: "general" },
          { channel: "bot-testing" },
          { channel: "welcome" }
        ] }
      ]
    } }
  ] },
  { title: "Modal", blocks: [
    { type: "modal", data: {
      title: "Capture Modal",
      rows: [
        "A text display component with **markdown** support",
        ["Short input", "Placeholder text", true],
        ["Paragraph input", "A longer multiline input", false, 1000],
        { label: "Select in a modal", description: "Pick an option", required: true, select: { placeholder: "Select an option", options: [["Option A", "First option"], "Option B"] } },
        { label: "User select in a modal", select: { placeholder: "Select a user", options: [
          { user: "Ewan", avatar: "/assets/images/logo/ewan.webp", username: "ewanhowell5195" },
          { user: "Wynem", avatar: "/assets/images/logo/logo.webp", username: "wynembot" }
        ] } },
        { label: "Colour picker", description: "Pick a colour", colour: true },
        { label: "File upload", description: "Upload up to 3 files", file: 3 },
        { label: "Checkbox group", description: "Pick some options", required: true, checkboxes: [["Checkbox A", "Description for A", true], "Checkbox B"] },
        { label: "Radio group", description: "Pick one option", required: true, radios: [["Radio A", "Description for A", true], "Radio B"] },
        { label: "Single checkbox", description: "Toggle this on or off", checkbox: false }
      ]
    } }
  ] },
  { title: "Components V2", blocks: [
    { type: "components", data: {
      components: [
        "Top level text display outside any container",
        { type: "container", accent: "#6C80F6", components: [
          "## Container with accent colour\nText display with **markdown**, `code`, [link](https://wynem.com) and <@Ewan>\n-# Small subtext line",
          { type: "section", text: "Section with a button accessory. This text is long enough to wrap onto multiple lines so the layout around the accessory can be seen properly.", button: { label: "Accessory" } },
          { type: "separator" },
          { type: "section", text: "Section with a thumbnail accessory", thumbnail: "/assets/images/logo/logo.webp" },
          { type: "separator", large: true },
          "Large spacing divider above, invisible below",
          { type: "separator", line: false },
          { type: "image", url: "/assets/images/features/glados.webp" },
          { type: "gallery", images: ["/assets/images/features/glados.webp", "/assets/images/logo/wynem_banner.webp"] },
          { type: "row", buttons: [
            { label: "Row in container", style: "blue" },
            { label: "Danger", style: "red" },
            { label: "Link", url: "https://wynem.com" },
            { menu: [
              { label: "Menu item", description: "Description here" },
              { label: "Danger item", emoji: "bin", style: "red" },
              { label: "Link item", url: "https://wynem.com" }
            ] }
          ] },
          { type: "select", placeholder: "Select inside a container", options: [["Option A", "Description here"], "Option B"] },
          { type: "file", name: "capture.txt", size: "21 bytes" },
          { type: "collapsible", items: [
            { label: "Expanded item", description: "Description here", expanded: true, components: ["Text display inside a collapsible"] },
            { label: "Collapsed item", components: [{ type: "section", text: "Section inside a collapsible", button: { label: "Accessory" } }] }
          ] }
        ] },
        { type: "container", components: ["Container without an accent colour"] }
      ]
    } }
  ] },
  { title: "Images", blocks: [
    { type: "embed", data: {
      description: "An embed image and thumbnail, click either to open it",
      image: imgs[1],
      thumbnail: imgs[2]
    } },
    { type: "embed", data: { image: imgs[0] } }
  ] },
  { title: "Media gallery layouts", blocks: [
    { type: "components", data: {
      components: [
        "One image",
        { type: "gallery", images: [imgs[0]] },
        "Two images",
        { type: "gallery", images: [imgs[0], imgs[1]] },
        "Three images",
        { type: "gallery", images: [imgs[0], imgs[1], imgs[2]] },
        "Four images",
        { type: "gallery", images: [imgs[0], imgs[1], imgs[2], imgs[3]] },
        "Five images, one spoilered, click the spoiler to reveal it",
        { type: "gallery", images: [imgs[0], imgs[1], imgs[2], imgs[3], { url: imgs[4], spoiler: true }] }
      ]
    } }
  ] },
  { title: "Identities", blocks: [
    { type: "embed", data: {
      username: "Wynem - Server logs",
      nameColour: "var(--dc-text)",
      tag: "APP",
      description: "A webhook message, plain APP tag with no verified tick"
    } },
    { type: "embed", data: {
      avatar: "/assets/images/features/customisation/avatar.webp",
      description: "A custom avatar override"
    } },
    { type: "embed", data: {
      userless: true,
      description: "A follow up message, with no avatar or name"
    } },
    { type: "embed", outline: true, data: { description: "An outlined avatar" } }
  ] },
  { title: "User messages and replies", blocks: [
    { type: "message", data: {
      name: "Ewan",
      colour: "#D14949",
      image: "/assets/images/logo/ewan.webp",
      message: "A plain user message"
    } },
    { type: "message", data: {
      name: "Ewan",
      colour: "#D14949",
      image: "/assets/images/logo/ewan.webp",
      message: "A user message with an attachment",
      attachment: "/assets/images/home/waterfall.webp"
    } },
    { type: "embed", data: {
      reply: {
        name: "Ewan",
        colour: "#D14949",
        image: "/assets/images/logo/ewan.webp",
        message: "e!command args"
      },
      title: "Reply",
      description: "A bot reply to a user message"
    } },
    { type: "embed", data: {
      command: {
        user: "Ewan",
        colour: "#D14949",
        image: "/assets/images/logo/ewan.webp",
        name: "command",
        options: [["option", "Value"], ["option2", "Value"]]
      },
      title: "Slash command",
      description: "A bot reply to a slash command"
    } }
  ] },
  { title: "Server invite", blocks: [
    { type: "embed", data: {
      content: "https://discord.com/invite/example",
      invite: {
        name: "Server name",
        icon: "/assets/images/logo/logo.webp",
        banner: "/assets/images/logo/wynem_banner.webp",
        community: true,
        online: "12",
        members: "345",
        established: "Jan 2025",
        description: "The server's description"
      }
    } },
    { type: "embed", data: {
      invite: { name: "No banner, badge, or description", icon: "/assets/images/logo/ewan_large.webp", online: "12", members: "345", established: "Jan 2025" }
    } }
  ] }
]

export const written = {
  placeholders: [{ name: "user", mention: "@" }, { name: "server" }],
  roles: { 1: "Moderator" },
  embed: {
    title: "Text written by a user",
    description: "**Bold**, *italic*, __underline__, ~~strikethrough~~ and ||a spoiler||\n- A list item\n- Another list item\n> A quote\nhttps://wynem.com and [a masked link](https://wynem.com)\n{{user}} joined {{server}}, with {{unknown}} left alone\n<@&1> <@123> <#123> @everyone <t:1700000000>\n`code`, \\*escaped\\* and <b>html</b> shown as text",
    fields: [["A field", "With `markdown` too"]],
    footer: ["Footer text"]
  }
}
