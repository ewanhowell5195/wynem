// must match EMBED_CHARACTERS in the bot's functions/messages/embedFields.js
export const MAX_CHARACTERS = 6000

export const countCharacters = values => [values.title, values.description, values.author, values.footer].concat(values.fields.flatMap(({ name, value }) => [name, value])).reduce((total, text) => total + text.length, 0)
