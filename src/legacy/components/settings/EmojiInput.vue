<script setup>
  import { ref, computed, nextTick } from "vue"
  import Icon from "../Icon.js"
  import Emoji from "../ui/Emoji.vue"
  import { customEmoji, emojiKey, useChoices } from "../../lib/choices.js"
  import { usePopout } from "../../lib/popout.js"

  const props = defineProps({ options: Array, taken: { type: Array, default: () => [] }, invalid: Boolean, clearable: Boolean, label: String, placeholder: { type: String, default: "Choose an emoji" } })

  const selected = defineModel({ type: String })

  const container = ref()
  const button = ref()
  const search = ref()
  const list = ref()
  const query = ref("")
  const active = ref(0)

  const { choices, empty } = useChoices("emojis")
  const { open, upwards, space, show, close } = usePopout(container, button)

  const height = computed(() => Math.max(150, Math.min(280, space.value - 90)))
  const isFree = option => !props.taken.some(emoji => emojiKey(emoji) === emojiKey(option.value))
  const matches = option => (option.search ?? option.label).toLowerCase().includes(query.value.toLowerCase().trim())
  const groups = computed(() => [{ name: "This server", options: props.options }, { name: "Everything else", options: choices.value }].map(({ name, options }) => ({ name, options: options.filter(option => isFree(option) && matches(option)) })).filter(group => group.options.length))
  const shown = computed(() => groups.value.flatMap(group => group.options))
  const name = computed(() => {
    if (!selected.value) return props.placeholder
    return customEmoji(selected.value)?.name ?? choices.value.find(option => emojiKey(option.value) === emojiKey(selected.value))?.label
  })

  async function start() {
    query.value = ""
    active.value = Math.max(0, shown.value.findIndex(option => selected.value && emojiKey(option.value) === emojiKey(selected.value)))
    show()
    await nextTick()
    search.value.focus({ preventScroll: true })
    scrollToActive("center")
  }

  function choose(option) {
    if (!option) return
    selected.value = option.value
    close()
  }

  const cells = () => Array.from(list.value.querySelectorAll(".choice"))

  function scrollToActive(block) {
    const cell = cells()[active.value]
    if (!cell) return
    const { offsetTop, offsetHeight } = cell
    const { scrollTop, clientHeight } = list.value
    if (block === "center") list.value.scrollTop = offsetTop - (clientHeight - offsetHeight) / 2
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
      Enter: () => choose(shown.value[active.value]),
      Escape: close
    }
    if (!actions[e.key]) return
    e.preventDefault()
    actions[e.key]()
  }
</script>

<template>
  <div ref="container" class="emoji-input">
    <button ref="button" type="button" class="input" :class="{ active: open, invalid }" aria-haspopup="listbox" :aria-expanded="open" :aria-label="`${label}: ${name}`" @click="open ? close() : start()">
      <Emoji v-if="selected" :emoji="selected" />
      <span class="chosen">{{ name }}</span>
      <Icon name="drop" />
    </button>
    <div v-if="open" class="popout" :class="{ upwards }" @keydown="onKey">
      <label class="filter">
        <Icon name="search" />
        <input ref="search" v-model="query" placeholder="Search..." spellcheck="false" autocomplete="off" @input="active = 0">
      </label>
      <button v-if="clearable && selected" type="button" class="none" @click="choose({ value: '' })">No emoji</button>
      <div ref="list" class="options" role="listbox" :style="{ height: `${height}px` }">
        <template v-for="group of groups" :key="group.name">
          <div v-if="options.length" class="group">{{ group.name }}</div>
          <div class="choices">
            <div v-for="option of group.options" :key="option.value" class="choice" :class="{ active: option === shown[active] }" role="option" :aria-selected="option.value === selected" :aria-label="option.label" @click="choose(option)" @pointermove="active = shown.indexOf(option)"><Emoji :emoji="option.value" /></div>
          </div>
        </template>
        <div v-if="!shown.length" class="empty">{{ empty ?? "Nothing matched your search" }}</div>
      </div>
      <div class="name">{{ shown[active]?.label }}</div>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  @import "../../styles/input.styl"

  .emoji-input
    position: relative
    width: 100%

  .input
    cursor: pointer
    user-select: none

    > svg
      width: 18px
      height: 18px
      flex-shrink: 0
      fill: var(--color-text-white)
      transition: transform .15s

    &.active > svg
      transform: rotate(180deg)

  .chosen
    flex: 1
    min-width: 0
    text-align: left
    white-space: nowrap
    overflow: hidden
    text-overflow: ellipsis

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
    padding: 6px
    box-sizing: border-box

  .group
    padding: 6px 6px 4px
    font-size: .85rem
    font-weight: 700
    color: var(--dc-text-faint)
    user-select: none

  .choices
    display: grid
    grid-template-columns: repeat(auto-fill, minmax(38px, 1fr))

  .choice
    display: flex
    align-items: center
    justify-content: center
    height: 38px
    border-radius: 6px
    font-size: 1.1rem
    cursor: pointer
    user-select: none

    &.active
      background-color: var(--color-grey-lighter)

  .name
    min-height: 1.2em
    padding: 8px 12px
    border-top: 2px solid var(--color-grey-lighter)
    font-size: .9rem
    color: var(--dc-text-muted)
    white-space: nowrap
    overflow: hidden
    text-overflow: ellipsis

  .empty
    padding: 16px 12px
    text-align: center
    color: var(--dc-text-faint)

  .none
    width: 100%
    padding: 8px 12px
    border: none
    border-bottom: 2px solid var(--color-grey-lighter)
    background: none
    color: var(--dc-text-muted)
    font: inherit
    text-align: left
    cursor: pointer
    user-select: none

    &:hover
      background-color: var(--color-grey-lighter)
      color: var(--color-text-white)
</style>
