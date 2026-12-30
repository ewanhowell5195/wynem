<script setup>
  import { ref, computed, nextTick } from "vue"
  import Icon from "../components/Icon.js"
  import { customEmoji, emojiKey } from "../lib/choices.js"
  import { usePopout } from "../lib/popout.js"
  import Emoji from "./Emoji.vue"
  import Field from "./Field.vue"

  const props = defineProps({ groups: Array, taken: { type: Array, default: () => [] }, label: String, ariaLabel: String, help: String, error: String, invalid: Boolean, clearable: Boolean, placeholder: { type: String, default: "Choose an emoji" }, empty: { type: String, default: "Nothing matched your search" }, disabled: Boolean })

  const selected = defineModel({ type: String })

  const root = ref()
  const button = ref()
  const search = ref()
  const list = ref()
  const query = ref("")
  const active = ref(0)

  const { open, upwards, space, show, close } = usePopout(root, button)

  const height = computed(() => Math.max(150, Math.min(280, space.value - 90)))
  const isFree = option => !props.taken.some(emoji => emojiKey(emoji) === emojiKey(option.value))
  const matches = option => (option.search ?? option.label).toLowerCase().includes(query.value.toLowerCase().trim())
  const isSelected = option => !!selected.value && emojiKey(option.value) === emojiKey(selected.value)
  const found = computed(() => props.groups.map(({ name, options }) => ({ name, options: options.filter(option => isFree(option) && matches(option)) })).filter(group => group.options.length))
  const shown = computed(() => found.value.flatMap(group => group.options))
  const name = computed(() => {
    if (!selected.value) return props.placeholder
    return customEmoji(selected.value)?.name ?? props.groups.flatMap(group => group.options).find(isSelected)?.label
  })

  async function start() {
    query.value = ""
    active.value = Math.max(0, shown.value.findIndex(isSelected))
    show()
    await nextTick()
    search.value.focus({ preventScroll: true })
    scrollToActive(true)
  }

  function pick(option) {
    if (!option) return
    selected.value = option.value
    close()
  }

  const cells = () => Array.from(list.value.querySelectorAll(".choice"))

  function scrollToActive(centre) {
    const cell = cells()[active.value]
    if (!cell) return
    const { offsetTop, offsetHeight } = cell
    const { scrollTop, clientHeight } = list.value
    if (centre) list.value.scrollTop = offsetTop - (clientHeight - offsetHeight) / 2
    else if (offsetTop < scrollTop) list.value.scrollTop = offsetTop
    else if (offsetTop + offsetHeight > scrollTop + clientHeight) list.value.scrollTop = offsetTop + offsetHeight - clientHeight
  }

  function move(step) {
    active.value = Math.max(0, Math.min(active.value + step, shown.value.length - 1))
    scrollToActive()
  }

  function moveRow(direction) {
    const all = cells()
    const current = all[active.value]
    if (!current) return
    const rest = direction > 0 ? all.slice(active.value) : all.slice(0, active.value + 1).reverse()
    const row = rest.find(cell => cell.offsetTop !== current.offsetTop)?.offsetTop
    const target = all.findLast(cell => cell.offsetTop === row && cell.offsetLeft <= current.offsetLeft)
    if (target) move(all.indexOf(target) - active.value)
  }

  function onKey(e) {
    const actions = {
      ArrowRight: () => move(1),
      ArrowLeft: () => move(-1),
      ArrowDown: () => moveRow(1),
      ArrowUp: () => moveRow(-1),
      Enter: () => pick(shown.value[active.value]),
      Escape: close
    }
    if (!actions[e.key]) return
    e.preventDefault()
    e.stopPropagation()
    actions[e.key]()
  }

  function onFocusOut(e) {
    if (e.relatedTarget && !root.value.contains(e.relatedTarget)) open.value = false
  }
</script>

<template>
  <Field :label="label" :help="help" :error="error" v-slot="{ id }">
    <div ref="root" class="emoji-picker" @focusout="onFocusOut">
      <button :id="id" ref="button" type="button" class="control" :class="{ open, invalid: invalid || error, disabled }" :disabled="disabled" aria-haspopup="listbox" :aria-expanded="open" :aria-label="ariaLabel && `${ariaLabel}: ${name}`" @click="open ? close() : start()">
        <Emoji v-if="selected" :emoji="selected" />
        <span class="value" :class="{ empty: !selected }">{{ name }}</span>
        <Icon name="chevron" />
      </button>
      <div v-if="open" class="menu ui-level-3" :class="{ above: upwards }" @keydown="onKey">
        <label class="filter">
          <Icon name="search" />
          <input ref="search" v-model="query" placeholder="Search..." spellcheck="false" autocomplete="off" @input="active = 0">
        </label>
        <div ref="list" class="list" role="listbox" :style="{ height: `${height}px` }">
          <template v-for="group in found" :key="group.name">
            <div v-if="groups.length > 1" class="group">{{ group.name }}</div>
            <div class="choices">
              <div v-for="option in group.options" :key="option.value" class="choice" :class="{ active: option === shown[active], selected: isSelected(option) }" role="option" :aria-selected="isSelected(option)" :aria-label="option.label" @click="pick(option)" @pointermove="active = shown.indexOf(option)"><Emoji :emoji="option.value" /></div>
            </div>
          </template>
          <div v-if="!shown.length" class="none">{{ empty }}</div>
        </div>
        <div class="bottom">
          <span>{{ shown[active]?.label }}</span>
          <button v-if="clearable && selected" type="button" @click="pick({ value: '' })">Remove</button>
        </div>
      </div>
    </div>
  </Field>
</template>

<style lang="stylus" scoped>
  @import "./control.styl"
  @import "./menu.styl"

  .emoji-picker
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

  .value
    flex: 1
    min-width: 0
    overflow: hidden
    text-overflow: ellipsis
    white-space: nowrap

    &.empty
      color: var(--ui-text-faint)

  .menu
    popover()

  .filter
    menu-filter()

  .list
    position: relative
    padding: var(--ui-space-2)
    overflow: hidden auto

  .group
    padding: var(--ui-space-1) var(--ui-space-1) var(--ui-space-2)
    color: var(--ui-text-muted)
    font: var(--ui-type-caption)
    user-select: none

    .choices + &
      padding-top: var(--ui-space-3)

  .choices
    display: grid
    grid-template-columns: repeat(auto-fill, minmax(36px, 1fr))
    gap: 2px

  .choice
    display: flex
    align-items: center
    justify-content: center
    height: 36px
    border-radius: var(--ui-radius-small)
    font-size: 18px
    cursor: pointer
    user-select: none

    &.selected
      background-color: var(--ui-blue-tint)

    &.active
      background-color: var(--ui-button)

  .none
    menu-empty()

  .bottom
    display: flex
    align-items: center
    gap: var(--ui-space-2)
    height: var(--ui-control-small)
    padding: 0 var(--ui-space-3)
    border-top: 1px solid var(--ui-line-strong)
    color: var(--ui-text-muted)
    font: var(--ui-type-small)

    span
      flex: 1
      min-width: 0
      overflow: hidden
      text-overflow: ellipsis
      white-space: nowrap

    button
      padding: 0
      border: none
      background: none
      color: var(--ui-red-text)
      font: inherit
      font-weight: 600
      cursor: pointer
      user-select: none

      &:hover, &:focus-visible
        outline: none
        text-decoration: underline
</style>
