<script setup>
  import { ref, computed, inject } from "vue"
  import Icon from "../Icon.js"
  import BotText from "../settings/BotText.vue"
  import { cleanText, textProblem } from "../../lib/validate.js"

  defineOptions({ inheritAttrs: false })
  const props = defineProps({ field: Object, errors: { type: Object, default: () => ({}) }, invalid: Boolean })

  const items = defineModel({ type: Array })

  const checkText = inject("checkText", (field, text) => textProblem(text, field))

  const input = ref()
  const draft = ref("")
  const problem = ref()

  const commas = computed(() => new RegExp(props.field.invalidChars ?? ",").test(","))

  function setDraft(text, reason) {
    draft.value = text
    problem.value = reason
    input.value?.setCustomValidity(text && reason ? reason.replaceAll("`", "\"") : "")
  }

  function add(parts) {
    const added = items.value.slice()
    const refused = []
    let reason
    for (const part of parts.map(part => cleanText(part, props.field)).filter(Boolean)) {
      if (added.includes(part)) {
        reason ??= `\`${part}\` is already on the list`
        continue
      }
      const found = added.length >= props.field.max ? `You can only add up to \`${props.field.max}\`` : checkText(props.field, part)
      if (found) {
        refused.push(part)
        reason ??= found
      } else added.push(part)
    }
    if (added.length > items.value.length) items.value = added
    setDraft(refused.join(commas.value ? ", " : " "), reason)
  }

  const separate = text => text.split(commas.value ? /[\s,]+/ : /\s+/)

  function onInput() {
    const parts = separate(draft.value)
    if (parts.length > 1) add(parts)
    else setDraft(draft.value)
  }

  function onEnter(e) {
    if (!draft.value) return
    e.preventDefault()
    add(separate(draft.value))
  }

  function onBackspace(e) {
    if (draft.value || !items.value.length) return
    e.preventDefault()
    remove(items.value.length - 1)
  }

  function remove(index) {
    items.value = items.value.toSpliced(index, 1)
    input.value?.focus()
  }
</script>

<template>
  <div class="box" :class="{ invalid: invalid || problem || Object.keys(errors).length }" @click.self="input?.focus()">
    <span v-for="(item, i) of items" :key="item" class="chip" :class="{ wrong: errors[i] }">
      <span class="text">{{ item }}</span>
      <button type="button" :title="`Remove ${item}`" @click="remove(i)"><Icon name="close" /></button>
    </span>
    <input v-if="items.length < field.max || draft" ref="input" v-model="draft" v-bind="$attrs" :placeholder="field.placeholder" spellcheck="false" autocomplete="off" autocapitalize="off" @input="onInput" @keydown.enter="onEnter" @keydown.backspace="onBackspace" @blur="draft && add(separate(draft))">
    <span class="count">{{ items.length }} of {{ field.max }}</span>
  </div>
  <BotText v-if="problem" class="problem" role="alert" :text="problem" />
  <BotText v-for="error of errors" class="problem" role="alert" :text="error" />
</template>

<style lang="stylus" scoped>
  .box
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: 6px
    min-height: 44px
    padding: 5px 12px 5px 6px
    box-sizing: border-box
    border: 2px solid var(--color-grey-lighter)
    border-radius: 8px
    background-color: var(--color-grey)
    cursor: text
    transition: border-color .15s

    &:hover
      border-color: var(--color-secondary)

    &:focus-within
      border-color: var(--color-blue)

    &.invalid
      border-color: var(--dc-required)

  .chip
    display: flex
    align-items: center
    max-width: 100%
    height: 30px
    border-radius: 6px
    background-color: var(--color-grey-lighter)
    cursor: default

    &.wrong
      box-shadow: 0 0 0 2px var(--dc-required)

  .text
    min-width: 0
    padding-left: 10px
    white-space: nowrap
    overflow: hidden
    text-overflow: ellipsis

  button
    display: flex
    padding: 6px
    border: none
    background: none
    cursor: pointer
    user-select: none

    svg
      width: 16px
      height: 16px
      fill: var(--dc-text-soft)

    &:hover svg
      fill: var(--color-text-white)

  input
    flex: 1
    min-width: 120px
    height: 30px
    padding: 0 6px
    border: none
    outline: none
    background: none
    color: var(--color-text-white)
    font: inherit

    &::placeholder
      color: var(--dc-text-faint)

  .count
    margin-left: auto
    font-size: .9rem
    color: var(--dc-text-faint)
    user-select: none

  .problem
    margin-top: 8px
    color: var(--dc-required)
</style>
