<script setup>
  import { ref, computed } from "vue"
  import DiscordIcon from "../../discord/Icon.js"
  import Button from "../../kit/Button.vue"
  import IconButton from "../../kit/IconButton.vue"
  import { errorsWithin } from "../../lib/fields.js"
  import Problem from "../Problem.vue"
  import ItemModal from "./ItemModal.vue"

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
  }

  function remove() {
    const { row, column } = editing.value
    rows.value = rows.value.with(row, rows.value[row].toSpliced(column, 1)).filter(row => row.length)
  }
</script>

<template>
  <div class="buttons-input">
    <div v-for="(row, y) in rows" :key="y" class="row">
      <button v-for="(button, x) in row" :key="x" type="button" class="link" :class="{ invalid: isInvalid(y, x) }" :title="button.url" @click="editing = { row: y, column: x }"><span>{{ button.label }}</span><DiscordIcon name="url" /></button>
      <IconButton v-if="row.length < field.max" small dashed class="add" icon="add" :label="`Add ${field.item} to row ${y + 1}`" @click="editing = { row: y, column: row.length }" />
    </div>
    <Button v-if="rows.length < field.max" small dashed class="add" icon="add" @click="editing = { row: rows.length, column: 0 }">{{ rows.length ? "Add row" : `Add ${field.item}` }}</Button>
    <Problem v-for="problem in problems" :key="problem.path" :text="problem.text" />
    <ItemModal v-if="editing" :item="field.item" :fields="field.fields" :values="rows[editing.row]?.[editing.column]" :errors="errorsWithin(errors, `${editing.row}.${editing.column}.`)" @save="save" @remove="remove" @close="editing = null" />
  </div>
</template>

<style lang="stylus" scoped>
  .buttons-input
    display: flex
    flex-direction: column
    align-items: flex-start
    gap: var(--ui-space-2)

  .row
    display: flex
    flex-wrap: wrap
    gap: var(--ui-space-2)
    max-width: 100%

  .link
    display: flex
    max-width: 100%
    align-items: center
    gap: 6px
    height: var(--ui-control-small)
    padding: 0 var(--ui-space-3)
    border: 1px solid transparent
    border-radius: var(--ui-radius)
    background-color: var(--ui-button)
    color: var(--ui-text)
    font: var(--ui-type-strong)
    font-size: 13px
    cursor: pointer
    user-select: none
    transition: background-color var(--ui-speed), border-color var(--ui-speed), color var(--ui-speed)

    &:hover
      background-color: var(--ui-button-hover)

    &:focus-visible
      outline: none
      box-shadow: 0 0 0 3px var(--ui-blue-ring)

    svg
      flex: none
      width: 16px
      height: 16px
      fill: currentColor

    &.invalid
      border-color: var(--ui-red)

    span
      min-width: 0
      overflow: hidden
      text-overflow: ellipsis
      white-space: nowrap
</style>
