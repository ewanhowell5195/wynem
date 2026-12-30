import { isImageUrl, toUrl } from "./messages.js"

// must match EMBED_CHARACTERS in the bot's functions/messages/embedFields.js
export const MAX_CHARACTERS = 6000

export const countCharacters = values => [values.title, values.description, values.author, values.footer].concat((values.fields ?? []).flatMap(({ name, value }) => [name, value])).reduce((total, text) => total + text.length, 0)

export function embedBlocker(values, characters = countCharacters(values)) {
  const unfinished = (values.fields ?? []).findIndex(field => !field.name.trim() && !field.value.trim())
  if (unfinished >= 0) return `Field ${unfinished + 1} needs a name or a value before the embed can be sent.`
  if (characters > MAX_CHARACTERS) return `The embed is over the ${MAX_CHARACTERS.toLocaleString()} character limit.`
}

const image = url => isImageUrl(url) ? toUrl(url) : undefined

export function embedData(values) {
  const { title, url, description, colour, author, authorImage, authorUrl, footer, footerImage, timestamp } = values
  const fields = values.fields ?? []
  const fieldRows = []
  for (const [i, { name, value, inline }] of fields.entries()) {
    if (!inline || !fields[i - 1]?.inline || fieldRows.at(-1).length === 3) fieldRows.push([])
    fieldRows.at(-1).push([name, value, inline])
  }
  return {
    title,
    url: url && toUrl(url),
    description,
    colour: colour || undefined,
    author: author ? [author, image(authorImage), authorUrl && toUrl(authorUrl)] : undefined,
    footer: footer ? [footer, image(footerImage)] : undefined,
    timestamp: timestamp && new Date(timestamp).toLocaleString([], { dateStyle: "short", timeStyle: "short" }),
    image: image(values.image),
    thumbnail: image(values.thumbnail),
    fields: fieldRows.length ? fieldRows.flat() : undefined,
    fieldRows
  }
}

// must match buildRulesEmbeds in the bot's functions/messages/rulesEmbedSender.js
export function rulesEmbeds(embed, rules, { author: defaultAuthor, descriptionCharacters }) {
  const author = embed.author ?? defaultAuthor
  const embeds = []
  let description = embed.description ? `${embed.description}\n` : ""
  for (const [i, [title, text]] of rules.entries()) {
    const rule = `## ${i + 1}: ${title}${text ? `\n${text}` : ""}\n`
    if (description.length + rule.length > descriptionCharacters) {
      embeds.push({ description, colour: embed.colour })
      description = ""
    }
    description += rule
  }
  if (description || !embeds.length) embeds.push({ description, colour: embed.colour })
  const characters = (embed.title?.length ?? 0) + author[0].length + (embed.footer?.[0].length ?? 0) + embeds.reduce((total, { description }) => total + description.length, 0)
  Object.assign(embeds[0], { author, title: embed.title, url: embed.url, thumbnail: embed.thumbnail })
  Object.assign(embeds.at(-1), { image: embed.image, footer: embed.footer })
  return { embeds, characters }
}
