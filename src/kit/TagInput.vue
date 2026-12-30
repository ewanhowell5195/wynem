<script setup>
  import { ref, computed } from "vue"
  import Chip from "./Chip.vue"
  import Field from "./Field.vue"

  defineOptions({ inheritAttrs: false })
  const props = defineProps({
    label: String,
    help: String,
    error: String,
    invalid: Boolean,
    invalidTags: { type: Array, default: () => [] },
    disabled: Boolean,
    max: { type: Number, default: Infinity },
    separators: { type: String, default: "," },
    clean: { type: Function, default: text => text.trim() },
    check: Function
  })

  const tags = defineModel({ type: Array })

  const input = ref()
  const draft = ref("")
  const problem = ref()

  const shownError = computed(() => problem.value ?? props.error)

  function setDraft(text, reason) {
    draft.value = text
    problem.value = reason
    input.value?.setCustomValidity(text && reason ? reason.replaceAll("`", "\"") : "")
  }

  function add(parts) {
    const added = tags.value.slice()
    const refused = []
    let reason
    for (const part of parts.map(part => props.clean(part)).filter(Boolean)) {
      if (added.includes(part)) {
        reason ??= `"${part}" is already on the list`
        continue
      }
      const found = added.length >= props.max ? `You can only add up to ${props.max}` : props.check?.(part)
      if (found) {
        refused.push(part)
        reason ??= found
      } else added.push(part)
    }
    if (added.length > tags.value.length) tags.value = added
    setDraft(refused.join(props.separators), reason)
  }

  const separate = text => props.separators ? text.split(new RegExp(`[${props.separators}]+`)) : [text]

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
    if (draft.value || !tags.value.length) return
    e.preventDefault()
    remove(tags.value.length - 1)
  }

  function remove(index) {
    tags.value = tags.value.toSpliced(index, 1)
    input.value?.focus()
  }
</script>

<template>
  <Field :label="label" :help="help" :error="shownError">
    <template #default="{ id }">
      <div class="control" :class="{ invalid: invalid || shownError || invalidTags.length, disabled }" @click.self="input?.focus()">
        <Chip v-for="(tag, i) in tags" :key="tag" removable :name="tag" :invalid="invalidTags.includes(i)" @remove="remove(i)" />
        <input v-if="tags.length < max || draft" :id="id" ref="input" v-model="draft" spellcheck="false" autocomplete="off" autocapitalize="off" v-bind="$attrs" :disabled="disabled" @input="onInput" @keydown.enter="onEnter" @keydown.backspace="onBackspace" @blur="draft && add(separate(draft))">
        <span v-if="max < Infinity" class="count">{{ tags.length }} of {{ max }}</span>
      </div>
    </template>
    <template v-if="$slots.help" #help><slot name="help"></slot></template>
    <template v-if="$slots.error" #error="{ error }"><slot name="error" :error="error"></slot></template>
  </Field>
</template>

<style lang="stylus" scoped>
  @import "./control.styl"

  .control
    flex-wrap: wrap
    gap: 6px
    padding: 5px var(--ui-space-3) 5px 6px
    cursor: text

  input
    flex: 1
    min-width: 120px
    height: 28px
    padding: 0 6px
    border: none
    outline: none
    background: none
    color: inherit
    font: inherit

    &::placeholder
      color: var(--ui-text-faint)

  .count
    margin-left: auto
    color: var(--ui-text-faint)
    font: var(--ui-type-small)
    user-select: none
</style>
