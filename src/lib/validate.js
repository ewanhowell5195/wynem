const listOf = value => Array.isArray(value) ? value : [value]

export const cleanText = (text, field) => field.lowercase ? text.trim().toLowerCase() : text.trim()

export const takenNames = (fields, entries, own) => new Set(entries.filter(entry => entry.name !== own).flatMap(entry => fields.filter(field => field.unique).flatMap(field => listOf(entry.values[field.id]))))

export function textProblem(value, field, taken) {
  const name = value.toLowerCase()
  const [character] = field.invalidChars && value.match(new RegExp(field.invalidChars)) || []
  if (character) return `You can't use ${/\s/.test(character) ? "spaces" : `the \`${character}\` character`} here`
  if (value.length > field.maxLength) return `\`${value}\` is too long. The maximum length is \`${field.maxLength}\` characters.`
  if (field.rule && new RegExp(field.rule.pattern).test(name)) return field.rule.message
  if (field.reserved?.includes(name)) return `\`${name}\` is reserved, please pick something else`
  if (field.unique && taken.has(name)) return `\`${name}\` is already in use by another command`
}

export function freeName(name, field, taken) {
  for (let i = 2; ; i++) {
    const free = name.slice(0, field.maxLength - String(i).length) + i
    if (!taken.has(free)) return free
  }
}

export function findProblems(fields, values, taken) {
  const problems = {}
  const texts = fields.filter(field => field.input === "text")
  for (const field of texts) if (values[field.id]) problems[field.id] = textProblem(values[field.id].trim(), field, taken)
  for (const field of fields.filter(field => field.input === "textList")) {
    const names = field.unique ? texts.filter(text => text.unique).map(text => cleanText(values[text.id], field)) : []
    values[field.id].forEach((item, i) => {
      problems[`${field.id}.${i}`] = names.includes(item) ? `\`${item}\` is already the command's name` : textProblem(item, field, taken)
    })
  }
  return Object.fromEntries(Object.entries(problems).filter(([, problem]) => problem))
}
