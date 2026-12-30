<script setup>
  import { ref, computed, nextTick } from "vue"
  import Icon from "../components/Icon.js"
  import Field from "./Field.vue"
  import { toItems } from "./options.js"

  const props = defineProps({ options: Array, label: String, help: String, error: String, prefix: String, placeholder: String, disabled: Boolean })

  const value = defineModel()

  const root = ref()
  const open = ref(false)
  const items = computed(() => toItems(props.options))
  const selected = computed(() => items.value.find(item => item.value === value.value))

  async function show() {
    open.value = true
    await nextTick()
    root.value.querySelector(".option.selected, .option")?.focus()
  }

  function hide() {
    open.value = false
    root.value.querySelector(".control").focus()
  }

  function pick(item) {
    value.value = item.value
    hide()
  }

  function move(e, step) {
    const options = Array.from(root.value.querySelectorAll(".option"))
    options[(options.indexOf(e.currentTarget) + step + options.length) % options.length].focus()
  }

  function onEscape(e) {
    if (!open.value) return
    e.stopPropagation()
    hide()
  }

  function onFocusOut(e) {
    if (!root.value.contains(e.relatedTarget)) open.value = false
  }
</script>

<template>
  <Field :label="label" :help="help" :error="error" v-slot="{ id }">
    <div class="select" ref="root" @focusout="onFocusOut" @keydown.esc="onEscape">
      <button :id="id" type="button" class="control" :class="{ open, invalid: error, disabled }" :disabled="disabled" aria-haspopup="listbox" :aria-expanded="open" @click="open ? hide() : show()" @keydown.down.prevent="show" @keydown.up.prevent="show">
        <span v-if="prefix" class="prefix">{{ prefix }}</span>
        <span class="value" :class="{ empty: !selected }">{{ selected?.label ?? placeholder }}</span>
        <Icon name="chevron" />
      </button>
      <!-- Safari does not focus a clicked button, which would fire focusout and close the menu before the click lands -->
      <div v-if="open" class="menu ui-level-3" role="listbox" @mousedown.prevent>
        <button v-for="item in items" :key="item.value" type="button" class="option" :class="{ selected: item === selected }" role="option" :aria-selected="item === selected" @click="pick(item)" @keydown.down.prevent="move($event, 1)" @keydown.up.prevent="move($event, -1)">
          <span v-if="prefix" class="prefix">{{ prefix }}</span>
          <span class="value">{{ item.label }}</span>
          <Icon v-if="item === selected" name="check-bold" />
        </button>
      </div>
    </div>
  </Field>
</template>

<style lang="stylus" scoped>
  @import "./control.styl"

  .select
    position: relative

  .control
    cursor: pointer
    user-select: none
    text-align: left

    svg
      width: 16px
      height: 16px
      transition: transform var(--ui-speed)

    &.open svg
      transform: rotate(180deg)

  .prefix
    margin-right: calc(var(--ui-space-1) * -1)
    color: var(--ui-text-muted)

  .value
    flex: 1
    min-width: 0
    overflow: hidden
    text-overflow: ellipsis
    white-space: nowrap

    &.empty
      color: var(--ui-text-faint)

  .menu
    position: absolute
    top: calc(100% + 4px)
    left: 0
    z-index: 20
    display: flex
    flex-direction: column
    gap: 2px
    min-width: 100%
    max-height: 280px
    padding: var(--ui-space-1)
    overflow-y: auto
    border: 1px solid var(--ui-line-strong)
    border-radius: var(--ui-radius)
    background-color: var(--ui-surface)
    box-shadow: var(--ui-shadow-raised)

  .option
    display: flex
    align-items: center
    gap: var(--ui-space-2)
    flex: none
    height: var(--ui-control-small)
    padding: 0 var(--ui-space-2)
    border: none
    border-radius: var(--ui-radius-small)
    outline: none
    background: none
    color: var(--ui-text-soft)
    font: var(--ui-type-body)
    text-align: left
    cursor: pointer
    user-select: none

    &:hover, &:focus-visible
      background-color: var(--ui-field)
      color: var(--ui-text)

    &.selected
      color: var(--ui-text)

    svg
      width: 16px
      height: 16px
      flex: none
      fill: var(--ui-blue-text)
</style>
