export const same = (a, b) => JSON.stringify(a) === JSON.stringify(b)

export const copy = value => JSON.parse(JSON.stringify(value))

export const emptyValues = fields => Object.fromEntries(fields.map(field => [field.id, copy(field.value)]))

export const errorsWithin = (errors, prefix) => Object.fromEntries(Object.entries(errors ?? {}).filter(([path]) => path.startsWith(prefix)).map(([path, problem]) => [path.slice(prefix.length), problem]))

export const errorsWithout = (errors, path) => Object.fromEntries(Object.entries(errors).filter(([key]) => key !== path && !key.startsWith(`${path}.`)))

export function groupFields(fields) {
  const groups = []
  for (const field of fields) {
    if (!groups.length || groups.at(-1).name !== field.section) groups.push({ name: field.section, fields: [] })
    groups.at(-1).fields.push(field)
  }
  return groups
}
