<script setup>
  import { ref } from "vue"
  import ItemModal from "./ItemModal.vue"
  import SortableList from "./SortableList.vue"
  import Icon from "../Icon.js"
  import BotText from "../settings/BotText.vue"
  import Button from "../ui/Button.vue"
  import Emoji from "../ui/Emoji.vue"
  import { findOption } from "../../lib/choices.js"
  import { errorsWithin } from "../../lib/fields.js"

  const props = defineProps({ field: Object, errors: Object, invalid: Boolean })

  const items = defineModel({ type: Array })
  const editing = ref()

  const [title, summary] = props.field.fields.filter(field => ["text", "longText", "command", "channel", "role", "emoji"].includes(field.input) && !field.tag)

  const problemsOf = i => errorsWithin(props.errors, `${i}.`)

  const textOf = (field, value) => ["channel", "role", "select"].includes(field.input) ? findOption(field, value).label : value

  const tagsOf = item => props.field.fields.filter(field => (field.tag || ["toggle", "select"].includes(field.input)) && item[field.id])

  function save(item) {
    items.value = editing.value === items.value.length ? items.value.concat(item) : items.value.with(editing.value, item)
    editing.value = null
  }

  function remove(index) {
    items.value = items.value.toSpliced(index, 1)
    editing.value = null
  }
</script>

<template>
  <div class="items">
    <SortableList v-if="items.length" v-slot="{ entry, index }" v-model="items" :item="field.item" :ordered="field.ordered">
      <div class="item" :class="{ invalid: Object.keys(problemsOf(index)).length }">
        <div class="line">
          <button type="button" class="open" @click="editing = index">
            <span class="text">
              <span class="title"><Emoji v-if="title.input === 'emoji'" :emoji="entry[title.id]" /><template v-else>{{ textOf(title, entry[title.id]) }}</template></span>
              <span v-if="summary && entry[summary.id]" class="summary">{{ textOf(summary, entry[summary.id]) }}</span>
            </span>
            <span v-for="tag of tagsOf(entry)" :key="tag.id" class="tag"><Emoji v-if="tag.input === 'emoji'" :emoji="entry[tag.id]" /><template v-else>{{ tag.input === "toggle" ? tag.label : textOf(tag, entry[tag.id]) }}</template></span>
          </button>
          <button type="button" class="remove" :title="`Remove ${field.item}`" @click="remove(index)"><Icon name="close" /></button>
        </div>
        <BotText v-for="problem of problemsOf(index)" class="error" role="alert" :text="problem" />
      </div>
    </SortableList>
    <div class="bottom">
      <Button v-if="items.length < field.max" secondary icon="add" @click="editing = items.length">Add {{ field.item }}</Button>
      <div class="count">{{ items.length }} of {{ field.max }}</div>
    </div>
    <ItemModal v-if="editing != null" :item="field.item" :fields="field.fields" :values="items[editing]" :others="items.toSpliced(editing, 1)" :errors="problemsOf(editing)" :removable="editing < items.length" @save="save" @remove="remove(editing)" @close="editing = null" />
  </div>
</template>

<style lang="stylus" scoped>
  .items
    display: flex
    flex-direction: column
    gap: 8px

  .item
    flex: 1
    min-width: 0
    border-radius: 8px
    overflow: hidden

    &.invalid
      box-shadow: 0 0 0 2px var(--dc-required)

  .line
    display: flex
    align-items: stretch

  button
    border: none
    background: none
    color: inherit
    font: inherit
    cursor: pointer
    user-select: none

  .open
    flex: 1
    min-width: 0
    display: flex
    align-items: center
    gap: 8px
    padding: 10px 12px
    text-align: left

    &:hover
      background-color: var(--color-grey-lighter)

  .text
    flex: 1
    min-width: 0

  .title, .summary
    display: block
    min-height: 1.2em
    white-space: nowrap
    overflow: hidden
    text-overflow: ellipsis

  .title
    font-weight: 700

  .summary
    margin-top: 2px
    font-size: .9rem
    color: var(--dc-text-muted)

  .tag
    flex-shrink: 0
    padding: 3px 8px
    border-radius: 6px
    background-color: var(--color-grey-lighter)
    font-size: .8rem
    color: var(--dc-text-soft)

  .remove
    display: flex
    align-items: center
    padding: 0 12px

    svg
      width: 18px
      height: 18px
      fill: var(--dc-text-soft)

    &:hover
      background-color: var(--color-grey-lighter)

  .error
    padding: 0 12px 10px
    color: var(--dc-required)

  .bottom
    display: flex
    flex-direction: var(--control-direction)
    align-items: center
    gap: 16px

    .button
      padding: 6px 16px
      box-shadow: none

  .count
    font-size: .9rem
    color: var(--dc-text-faint)
</style>
