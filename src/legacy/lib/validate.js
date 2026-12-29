const listOf = value => Array.isArray(value) ? value : [value]

export function cleanText(text, field) {
  const cleaned = field.lowercase || field.slug ? text.trim().toLowerCase() : text.trim()
  return field.slug ? cleaned.replace(/_|\s/g, "-") : cleaned
}

const sharesNames = (a, b) => !!a.unique && a.unique === b.unique

export function takenNames(field, { fields, entries }, values, own) {
  const parent = fields.find(other => other.id === field.within)
  const others = entries.filter(entry => entry.name !== own && (!parent || entry.values[parent.id] === cleanText(values[parent.id], parent)))
  return new Set(others.flatMap(entry => fields.filter(other => sharesNames(other, field)).flatMap(other => listOf(entry.values[other.id]))).map(name => name.toLowerCase()))
}

export function textProblem(value, field, taken, item) {
  const name = value.toLowerCase()
  const [character] = field.invalidChars && value.match(new RegExp(field.invalidChars)) || []
  if (character) return `You can't use ${/\s/.test(character) ? "spaces" : `the \`${character}\` character`} here`
  if (value.length > field.maxLength) return `\`${value}\` is too long. The maximum length is \`${field.maxLength}\` characters.`
  if (field.rule && new RegExp(field.rule.pattern).test(name)) return field.rule.message
  if (field.reserved?.includes(name)) return `\`${name}\` is reserved, please pick something else`
  if (taken?.has(name)) return `\`${value}\` is already in use by another ${item}`
}

export function freeName(name, field, taken) {
  for (let i = 2; ; i++) {
    const free = name.slice(0, field.maxLength - String(i).length) + i
    if (!taken.has(free.toLowerCase())) return free
  }
}

export function findListProblem(text, field, list, values, own) {
  const names = list.fields.filter(other => other.input === "text" && sharesNames(other, field)).map(other => cleanText(values[other.id], field))
  return names.includes(text) ? `\`${text}\` is already in use by this ${list.item}` : textProblem(text, field, takenNames(field, list, values, own), list.item)
}

export function findProblems(list, values, own) {
  const problems = list.fields.flatMap(field => {
    const value = values[field.id]
    if (field.input === "textList") return value.map((text, i) => [`${field.id}.${i}`, findListProblem(text, field, list, values, own)])
    return field.input === "text" && value ? [[field.id, textProblem(cleanText(value, field), field, takenNames(field, list, values, own), list.item)]] : []
  })
  return Object.fromEntries(problems.filter(([, problem]) => problem))
}
