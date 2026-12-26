import { groupFields } from "./fields.js"

const isSingle = system => system.fields.length === 1

const rowOf = (system, field, { label, description, commands }) => ({ key: `${system.id}.${field.id}`, field, label, name: label ?? system.name, description, commands })

const rowsOf = system => system.fields.map(field => rowOf(system, field, isSingle(system) ? { label: system.name, description: system.description, commands: system.commands } : field))

const sectionsOf = system => groupFields(system.fields).map(({ name, fields }) => ({ name, rows: fields.map(field => rowOf(system, field, field)) }))

const cardOf = system => ({ name: system.name, description: system.description, commands: system.commands, rows: system.fields.map(field => rowOf(system, field, isSingle(system) ? {} : field)) })

const groupOf = ({ name, description, commands, systems }) => ({ name, description, commands, rows: systems.flatMap(rowsOf) })

export const findOnlySystem = ({ name, systems, groups = [] }) => systems.length === 1 && !groups.length && systems[0].name === name ? systems[0] : undefined

export function makeCards(category) {
  const { systems, groups } = category
  const only = findOnlySystem(category)
  if (only) return sectionsOf(only)
  if (!groups) return systems.map(cardOf)
  const single = systems.filter(isSingle).map(system => ({ rows: rowsOf(system) }))
  const titled = systems.filter(system => !isSingle(system)).map(cardOf).concat(groups.map(groupOf)).sort((a, b) => a.name.localeCompare(b.name))
  return single.concat(titled)
}
