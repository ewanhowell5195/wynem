<script setup>
  import { ref, computed, watch, nextTick } from "vue"
  import Icon from "../Icon.js"
  import { onClickOutside } from "../../lib/outside.js"

  const props = defineProps({ options: Array, default: String, invalid: Boolean, label: String, placeholder: String, empty: { type: String, default: "Nothing matched your search" } })

  const selected = defineModel({ type: String })
  const container = ref()
  const button = ref()
  const search = ref()
  const list = ref()
  const open = ref(false)
  const query = ref("")
  const active = ref(0)
  const upwards = ref(false)
  const height = ref(0)

  const searchable = computed(() => props.options.length > 10)
  const shown = computed(() => {
    const text = query.value.toLowerCase().trim()
    const matches = props.options.filter(option => text || !option.searchOnly || option.value === selected.value).map(option => ({ option, index: option.label.toLowerCase().indexOf(text) })).filter(match => match.index !== -1)
    return matches.sort((a, b) => (a.index > 0) - (b.index > 0)).map(match => match.option)
  })
  const text = computed(() => props.options.find(option => option.value === selected.value)?.label ?? (selected.value || props.placeholder))

  function place() {
    const margin = 60
    const { top, bottom } = button.value.getBoundingClientRect()
    const above = top - margin
    const below = innerHeight - bottom - margin
    upwards.value = below < 330 && above > below
    height.value = Math.max(114, Math.min(264, (upwards.value ? above : below) - (searchable.value ? 50 : 8)))
  }

  async function show() {
    place()
    query.value = ""
    active.value = Math.max(0, shown.value.findIndex(option => option.value === selected.value))
    open.value = true
    await nextTick()
    const target = searchable.value ? search.value : list.value
    target.focus({ preventScroll: true })
    scrollToActive("center")
  }

  function close() {
    open.value = false
    button.value.focus({ preventScroll: true })
  }

  function choose(option) {
    if (!option) return
    selected.value = option.value
    close()
  }

  function scrollToActive(block) {
    const element = list.value.children[active.value]
    if (!element) return
    const top = element.offsetTop - (block === "center" ? (list.value.clientHeight - element.offsetHeight) / 2 : 0)
    if (block === "center" || top < list.value.scrollTop) list.value.scrollTop = top
    else list.value.scrollTop = Math.max(list.value.scrollTop, top + element.offsetHeight - list.value.clientHeight)
  }

  async function move(step) {
    active.value = Math.max(0, Math.min(active.value + step, shown.value.length - 1))
    await nextTick()
    scrollToActive()
  }

  function onKey(e) {
    const actions = {
      ArrowDown: () => move(1),
      ArrowUp: () => move(-1),
      Enter: () => choose(shown.value[active.value]),
      Escape: close
    }
    if (!actions[e.key]) return
    e.preventDefault()
    actions[e.key]()
  }

  watch(searchable, () => open.value && show())

  onClickOutside(container, () => open.value = false)
</script>

<template>
  <div class="select" ref="container">
    <button type="button" class="input" :class="{ active: open, invalid }" ref="button" aria-haspopup="listbox" :aria-expanded="open" :aria-label="`${label}: ${text}`" @click="open ? close() : show()">
      <span>{{ text }}</span>
      <Icon name="drop" />
    </button>
    <div v-if="open" class="popout" :class="{ upwards }" @keydown="onKey">
      <label v-if="searchable" class="filter">
        <Icon name="search" />
        <input v-model="query" ref="search" placeholder="Search..." spellcheck="false" autocomplete="off" @input="active = 0">
      </label>
      <div class="options" ref="list" role="listbox" tabindex="-1" :style="{ maxHeight: `${height}px` }">
        <div v-for="(option, i) of shown" :key="option.value" class="option" :class="{ active: i === active }" role="option" :aria-selected="option.value === selected" @click="choose(option)" @pointermove="active = i">
          <span v-if="option.colour" class="dot" :style="{ backgroundColor: option.colour }"></span>
          <span class="label">{{ option.label }}</span>
          <span v-if="option.detail" class="detail">{{ option.detail }}</span>
          <span v-if="option.value === props.default" class="detail">Default</span>
          <Icon v-if="option.value === selected" name="check" />
        </div>
      </div>
      <div v-if="!shown.length" class="empty">{{ empty }}</div>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  @import "../../styles/input.styl"

  .select
    position: relative
    width: 100%

  .input
    cursor: pointer
    user-select: none

    > span
      flex: 1
      text-align: left
      white-space: nowrap
      overflow: hidden
      text-overflow: ellipsis

    > svg
      width: 18px
      height: 18px
      flex-shrink: 0
      fill: var(--color-text-white)
      transition: transform .15s

    &.active > svg
      transform: rotate(180deg)

  .popout
    position: absolute
    top: calc(100% + 6px)
    left: 0
    right: 0
    z-index: 3
    overflow: hidden
    border: 2px solid var(--color-grey-lighter)
    border-radius: 8px
    background-color: var(--color-grey)
    box-shadow: 0 10px 20px var(--color-shadow)

    &.upwards
      top: auto
      bottom: calc(100% + 6px)

  .filter
    display: flex
    align-items: center
    gap: 8px
    padding: 0 12px
    border-bottom: 2px solid var(--color-grey-lighter)
    cursor: text

    svg
      width: 20px
      height: 20px
      flex-shrink: 0
      fill: var(--dc-text-faint)

    input
      flex: 1
      min-width: 0
      height: 40px
      padding: 0
      border: none
      outline: none
      background: none
      font-size: 1rem

      &::placeholder
        color: var(--dc-text-faint)

  .options
    position: relative
    overflow: hidden auto
    outline: none

  .option
    display: flex
    align-items: center
    gap: 8px
    padding: 10px 12px
    cursor: pointer
    user-select: none

    &.active
      background-color: var(--color-grey-lighter)

    .label
      flex: 1
      min-width: 0
      overflow-wrap: anywhere

    svg
      width: 18px
      height: 18px
      flex-shrink: 0
      fill: var(--color-blue-light)

  .dot
    flex-shrink: 0
    width: 12px
    height: 12px
    border-radius: 50%

  .detail
    max-width: 45%
    white-space: nowrap
    overflow: hidden
    text-overflow: ellipsis
    font-size: .85rem
    color: var(--dc-text-faint)

  .empty
    padding: 16px 12px
    text-align: center
    color: var(--dc-text-faint)
</style>
