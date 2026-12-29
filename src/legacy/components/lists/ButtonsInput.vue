<script setup>
  import { ref, computed } from "vue"
  import ItemModal from "./ItemModal.vue"
  import Icon from "../Icon.js"
  import BotText from "../settings/BotText.vue"
  import { errorsWithin } from "../../lib/fields.js"

  const props = defineProps({ field: Object, errors: Object, invalid: Boolean })

  const rows = defineModel({ type: Array })
  const editing = ref()

  const problems = computed(() => Object.entries(props.errors ?? {}).map(([path, text]) => {
    const [row, column] = path.split(".")
    return { path, text: `${rows.value[row]?.[column]?.label || props.field.item}: ${text}` }
  }))

  const isInvalid = (row, column) => Object.keys(errorsWithin(props.errors, `${row}.${column}.`)).length > 0

  function save(button) {
    const { row, column } = editing.value
    if (row === rows.value.length) rows.value = rows.value.concat([[button]])
    else rows.value = rows.value.with(row, column === rows.value[row].length ? rows.value[row].concat(button) : rows.value[row].with(column, button))
    editing.value = null
  }

  function remove() {
    const { row, column } = editing.value
    rows.value = rows.value.with(row, rows.value[row].toSpliced(column, 1)).filter(row => row.length)
    editing.value = null
  }
</script>

<template>
  <div class="rows">
    <div v-for="(row, y) of rows" :key="y" class="row">
      <button v-for="(button, x) of row" :key="x" type="button" class="link" :class="{ invalid: isInvalid(y, x) }" :title="button.url" @click="editing = { row: y, column: x }"><span>{{ button.label }}</span><Icon name="url" /></button>
      <button v-if="row.length < field.max" type="button" class="add" :title="`Add ${field.item} to row ${y + 1}`" @click="editing = { row: y, column: row.length }"><Icon name="add" /></button>
    </div>
    <button v-if="rows.length < field.max" type="button" class="add wide" @click="editing = { row: rows.length, column: 0 }"><Icon name="add" />{{ rows.length ? "Add row" : `Add ${field.item}` }}</button>
    <BotText v-for="problem of problems" :key="problem.path" class="error" role="alert" :text="problem.text" />
    <ItemModal v-if="editing" :item="field.item" :fields="field.fields" :values="rows[editing.row]?.[editing.column]" :errors="errorsWithin(errors, `${editing.row}.${editing.column}.`)" :removable="!!rows[editing.row]?.[editing.column]" @save="save" @remove="remove" @close="editing = null" />
  </div>
</template>

<style lang="stylus" scoped>
  .rows
    display: flex
    flex-direction: column
    align-items: flex-start
    gap: 8px

  .row
    display: flex
    flex-wrap: wrap
    gap: 8px
    max-width: 100%

  button
    display: flex
    align-items: center
    gap: 6px
    min-height: 40px
    padding: 4px 14px
    border: 2px solid var(--color-grey-lighter)
    border-radius: 8px
    background-color: var(--color-grey)
    color: inherit
    font: inherit
    font-weight: 700
    cursor: pointer
    user-select: none
    transition: border-color .15s, background-color .15s

    &:hover
      border-color: var(--color-secondary)

    &.invalid
      border-color: var(--dc-required)

  .link
    max-width: 100%
    background-color: var(--color-grey-lighter)

    span
      min-width: 0
      overflow: hidden
      text-overflow: ellipsis
      white-space: nowrap

  svg
    width: 18px
    height: 18px
    flex-shrink: 0
    fill: var(--dc-text-soft)

  .add
    border-style: dashed
    background: none
    color: var(--dc-text-soft)

    &:not(.wide)
      padding: 4px 9px

  .error
    color: var(--dc-required)
</style>
