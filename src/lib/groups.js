import { groupFields } from "./fields.js"

const rowOf = (system, field, { label, description, commands }) => ({ key: `${system.id}.${field.id}`, field, name: label, fieldName: label ?? system.name, description, commands })

const isSingle = system => system.fields.length === 1

const rowsOf = system => system.fields.map(field => rowOf(system, field, isSingle(system) ? { label: system.name, description: system.description, commands: system.commands } : field))

const sectionsOf = system => groupFields(system.fields).map(({ name, fields }) => ({ name, rows: fields.map(field => rowOf(system, field, field)) }))

const groupOf = ({ name, description, commands, systems }) => ({ name, description, commands, rows: systems.flatMap(rowsOf) })

export const findOnlySystem = ({ name, systems, groups = [] }) => systems.length === 1 && !groups.length && systems[0].name === name ? systems[0] : undefined

export function makeGroups(category) {
  const only = findOnlySystem(category)
  if (only) return sectionsOf(only)
  const { systems, groups = [] } = category
  const single = systems.filter(isSingle).flatMap(rowsOf)
  const titled = systems.filter(system => !isSingle(system)).map(system => groupOf(Object.assign({}, system, { systems: [system] }))).concat(groups.map(groupOf)).sort((a, b) => a.name.localeCompare(b.name))
  return (single.length ? [{ rows: single }] : []).concat(titled)
}
