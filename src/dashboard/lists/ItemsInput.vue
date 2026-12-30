<script setup>
  import { ref } from "vue"
  import Badge from "../../kit/Badge.vue"
  import Button from "../../kit/Button.vue"
  import Emoji from "../../kit/Emoji.vue"
  import List from "../../kit/List.vue"
  import { findOption } from "../../lib/choices.js"
  import { errorsWithin } from "../../lib/fields.js"
  import Problem from "../Problem.vue"
  import ItemModal from "./ItemModal.vue"

  const props = defineProps({ field: Object, errors: Object, invalid: Boolean })

  const items = defineModel({ type: Array })
  const editing = ref()

  const [title, summary] = props.field.fields.filter(field => ["text", "longText", "command", "channel", "role", "emoji"].includes(field.input) && !field.tag)

  const problemsOf = i => errorsWithin(props.errors, `${i}.`)

  const textOf = (field, value) => ["channel", "role", "select"].includes(field.input) ? findOption(field, value).label : value

  const tagsOf = item => props.field.fields.filter(field => (field.tag || ["toggle", "select"].includes(field.input)) && item[field.id])

  const save = item => items.value = editing.value === items.value.length ? items.value.concat(item) : items.value.with(editing.value, item)
  const remove = index => items.value = items.value.toSpliced(index, 1)
</script>

<template>
  <div class="items">
    <List v-if="items.length" v-slot="{ entry, index }" v-model="items" flush removable :reorderable="field.ordered" :item="field.item" :invalid="items.map((item, i) => Object.keys(problemsOf(i)).length > 0)">
      <div class="item">
        <button type="button" class="open" @click="editing = index">
          <span class="text">
            <strong><Emoji v-if="title.input === 'emoji'" :emoji="entry[title.id]" /><template v-else>{{ textOf(title, entry[title.id]) }}</template></strong>
            <small v-if="summary && entry[summary.id]">{{ textOf(summary, entry[summary.id]) }}</small>
          </span>
          <Badge v-for="tag in tagsOf(entry)" :key="tag.id"><Emoji v-if="tag.input === 'emoji'" :emoji="entry[tag.id]" /><template v-else>{{ tag.input === "toggle" ? tag.label : textOf(tag, entry[tag.id]) }}</template></Badge>
        </button>
        <Problem v-for="problem in problemsOf(index)" :text="problem" />
      </div>
    </List>
    <div class="bottom">
      <Button v-if="items.length < field.max" small secondary icon="add" @click="editing = items.length">Add {{ field.item }}</Button>
      <span class="count">{{ items.length }} of {{ field.max }}</span>
    </div>
    <ItemModal v-if="editing != null" :item="field.item" :fields="field.fields" :values="items[editing]" :others="items.toSpliced(editing, 1)" :errors="problemsOf(editing)" @save="save" @remove="remove(editing)" @close="editing = null" />
  </div>
</template>

<style lang="stylus" scoped>
  .items
    display: flex
    flex-direction: column
    gap: var(--ui-space-3)

  .item
    flex: 1
    display: flex
    flex-direction: column
    min-width: 0

    .problem
      margin: 0
      padding: 0 var(--ui-space-3) var(--ui-space-2)

  .open
    flex: 1
    display: flex
    align-items: center
    gap: var(--ui-space-2)
    min-width: 0
    padding: var(--ui-space-2) var(--ui-space-3)
    border: none
    border-radius: var(--ui-radius)
    background: none
    color: var(--ui-text)
    font: var(--ui-type-body)
    text-align: left
    cursor: pointer
    user-select: none

    &:hover
      background-color: var(--ui-button-hover)

    &:focus-visible
      outline: none
      box-shadow: inset 0 0 0 2px var(--ui-blue)

  .text
    flex: 1
    min-width: 0

  strong, small
    display: block
    min-height: 1.2em
    overflow: hidden
    text-overflow: ellipsis
    white-space: nowrap

  strong
    font: var(--ui-type-strong)

  small
    font: var(--ui-type-small)
    color: var(--ui-text-muted)

  .bottom
    display: flex
    align-items: center
    gap: var(--ui-space-3)

  .count
    color: var(--ui-text-faint)
    font: var(--ui-type-small)
</style>
