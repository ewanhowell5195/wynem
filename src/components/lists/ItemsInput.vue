<script setup>
  import { ref } from "vue"
  import ItemModal from "./ItemModal.vue"
  import Icon from "../Icon.js"
  import BotText from "../settings/BotText.vue"
  import Button from "../ui/Button.vue"
  import { errorsWithin } from "../../lib/fields.js"

  const props = defineProps({ field: Object, errors: Object, invalid: Boolean })

  const items = defineModel({ type: Array })
  const editing = ref()

  const [title, summary] = props.field.fields.filter(field => ["text", "longText"].includes(field.input))

  function tags(item) {
    return props.field.fields.flatMap(field => {
      if (field.input === "toggle") return item[field.id] ? [field.label] : []
      if (field.input === "select") return [field.options.find(option => option.value === item[field.id]).label]
      return []
    })
  }

  function save(item) {
    items.value = editing.value === items.value.length ? items.value.concat(item) : items.value.with(editing.value, item)
    editing.value = null
  }

  function remove(index) {
    items.value = items.value.toSpliced(index, 1)
    editing.value = null
  }

  function move(index, by) {
    items.value = items.value.with(index, items.value[index + by]).with(index + by, items.value[index])
  }
</script>

<template>
  <div class="items">
    <div v-for="(item, i) of items" :key="i" class="item" :class="{ invalid: Object.keys(errorsWithin(errors, `${i}.`)).length }">
      <div class="row">
        <button type="button" class="open" @click="editing = i">
          <span class="text">
            <span class="title">{{ item[title.id] }}</span>
            <span class="summary">{{ item[summary.id] }}</span>
          </span>
          <span v-for="tag of tags(item)" class="tag">{{ tag }}</span>
        </button>
        <button type="button" class="move up" :disabled="!i" :title="`Move ${field.item} up`" @click="move(i, -1)"><Icon name="drop" /></button>
        <button type="button" class="move" :disabled="i === items.length - 1" :title="`Move ${field.item} down`" @click="move(i, 1)"><Icon name="drop" /></button>
        <button type="button" class="move" :title="`Remove ${field.item}`" @click="remove(i)"><Icon name="close" /></button>
      </div>
      <BotText v-for="problem of errorsWithin(errors, `${i}.`)" class="error" role="alert" :text="problem" />
    </div>
    <div class="bottom">
      <Button v-if="items.length < field.max" secondary icon="add" @click="editing = items.length">Add {{ field.item }}</Button>
      <div class="count">{{ items.length }} of {{ field.max }}</div>
    </div>
    <ItemModal v-if="editing != null" :item="field.item" :fields="field.fields" :values="items[editing]" :errors="errorsWithin(errors, `${editing}.`)" :removable="editing < items.length" @save="save" @remove="remove(editing)" @close="editing = null" />
  </div>
</template>

<style lang="stylus" scoped>
  .items
    display: flex
    flex-direction: column
    gap: 8px

  .item
    border: 2px solid var(--color-grey-lighter)
    border-radius: 8px
    background-color: var(--color-grey)
    overflow: hidden

    &.invalid
      border-color: var(--dc-required)

  .row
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
      background-color: var(--color-grey-light)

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

  .move
    display: flex
    align-items: center
    padding: 0 8px

    svg
      width: 18px
      height: 18px
      fill: var(--dc-text-soft)

    &:hover
      background-color: var(--color-grey-lighter)

    &:disabled
      opacity: .3
      pointer-events: none

  .up svg
    transform: rotate(180deg)

  .error
    padding: 0 12px 10px
    color: var(--dc-required)

  .bottom
    display: flex
    align-items: center
    gap: 16px

    .button
      padding: 6px 16px
      box-shadow: none

  .count
    font-size: .9rem
    color: var(--dc-text-faint)
</style>
