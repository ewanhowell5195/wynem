<script setup>
  import { ref, computed, watch, nextTick, onBeforeUnmount } from "vue"
  import flatpickr from "flatpickr"
  import Icon from "../components/Icon.js"
  import { usePopout } from "../lib/popout.js"
  import Field from "./Field.vue"

  defineProps({ label: String, ariaLabel: String, help: String, error: String, invalid: Boolean, placeholder: { type: String, default: "Choose a date" }, disabled: Boolean })

  const date = defineModel({ type: String })

  const root = ref()
  const button = ref()
  const input = ref()

  const { open, upwards, show, close } = usePopout(root, button)

  const text = computed(() => date.value && new Date(date.value).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }))

  let picker

  function clear() {
    date.value = ""
    close()
  }

  function onEscape(e) {
    if (!open.value) return
    e.preventDefault()
    e.stopPropagation()
    close()
  }

  function onFocusOut(e) {
    if (e.relatedTarget && !root.value.contains(e.relatedTarget)) open.value = false
  }

  function remove() {
    picker?.destroy()
    picker = null
  }

  watch(open, async value => {
    remove()
    if (!value) return
    await nextTick()
    picker = flatpickr(input.value, {
      inline: true,
      enableTime: true,
      time_24hr: true,
      monthSelectorType: "static",
      defaultDate: date.value || null,
      locale: { firstDayOfWeek: 1 },
      prevArrow: '<svg viewBox="0 0 24 24"><path d="m14 18-6-6 6-6 1.4 1.4-4.6 4.6 4.6 4.6z"/></svg>',
      nextArrow: '<svg viewBox="0 0 24 24"><path d="M12.6 12 8 7.4 9.4 6l6 6-6 6L8 16.6z"/></svg>',
      onChange: ([chosen]) => date.value = chosen ? chosen.toISOString() : ""
    })
  })

  onBeforeUnmount(remove)
</script>

<template>
  <Field :label="label" :help="help" :error="error" v-slot="{ id }">
    <div ref="root" class="date-input" @keydown.esc="onEscape" @focusout="onFocusOut">
      <button :id="id" ref="button" type="button" class="control" :class="{ open, invalid: invalid || error, disabled }" :disabled="disabled" aria-haspopup="dialog" :aria-expanded="open" :aria-label="ariaLabel && `${ariaLabel}: ${text || placeholder}`" @click="open ? close() : show()">
        <Icon name="calendar" />
        <span class="value" :class="{ empty: !text }">{{ text || placeholder }}</span>
        <Icon class="chevron" name="chevron" />
      </button>
      <div v-if="open" class="menu ui-level-3" :class="{ above: upwards }" role="dialog" aria-label="Date and time">
        <input ref="input" type="hidden">
        <button v-if="date" type="button" class="clear" @click="clear">Clear</button>
      </div>
    </div>
  </Field>
</template>

<style lang="stylus" scoped>
  @import "./control.styl"
  @import "./menu.styl"

  .date-input
    position: relative

  .control
    cursor: pointer
    user-select: none
    text-align: left

    .chevron
      width: 16px
      height: 16px
      transition: transform var(--ui-speed)

    &.open .chevron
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
    min-width: 264px

    > input
      display: none

  .clear
    position: absolute
    right: var(--ui-space-3)
    bottom: 17px
    padding: 0
    border: none
    background: none
    color: var(--ui-red-text)
    font: var(--ui-type-small)
    font-weight: 600
    cursor: pointer
    user-select: none

    &:hover, &:focus-visible
      outline: none
      text-decoration: underline

  :deep(.flatpickr-calendar)
    font: var(--ui-type-body)
    user-select: none

  :deep(.flatpickr-months)
    display: flex
    align-items: center
    padding: var(--ui-space-2) var(--ui-space-2) 0

  :deep(.flatpickr-month)
    flex: 1
    order: 1

  :deep(.flatpickr-current-month)
    display: flex
    align-items: center
    justify-content: center
    gap: var(--ui-space-1)
    font: var(--ui-type-strong)

  :deep(.flatpickr-prev-month), :deep(.flatpickr-next-month)
    display: flex
    align-items: center
    justify-content: center
    width: 32px
    height: 32px
    border-radius: var(--ui-radius-small)
    cursor: pointer

    svg
      width: 20px
      height: 20px
      fill: var(--ui-text-muted)

    &:hover
      background-color: var(--ui-field)

      svg
        fill: var(--ui-text)

  :deep(.flatpickr-next-month)
    order: 2

  :deep(.numInputWrapper)
    position: relative

    input
      width: 100%
      height: 32px
      margin: 0
      padding: 0 18px 0 6px
      border: none
      border-radius: var(--ui-radius-small)
      outline: none
      appearance: textfield
      background: none
      color: var(--ui-text)
      font: inherit
      text-align: center

      &::-webkit-inner-spin-button, &::-webkit-outer-spin-button
        margin: 0
        appearance: none

      &:hover, &:focus
        background-color: var(--ui-field)

    span
      position: absolute
      right: 1px
      display: flex
      align-items: center
      justify-content: center
      width: 16px
      height: 15px
      cursor: pointer

      &::after
        content: ""
        border: 4px solid transparent

      &:hover::after
        opacity: 1

    .arrowUp
      top: 1px

      &::after
        margin-bottom: 2px
        border-top: none
        border-bottom-color: var(--ui-text-muted)

    .arrowDown
      bottom: 1px

      &::after
        margin-top: 2px
        border-bottom: none
        border-top-color: var(--ui-text-muted)

  :deep(.flatpickr-current-month .numInputWrapper)
    width: 66px

  :deep(.flatpickr-innerContainer)
    padding: var(--ui-space-1) var(--ui-space-2) var(--ui-space-2)

  :deep(.flatpickr-weekdaycontainer), :deep(.dayContainer)
    display: grid
    grid-template-columns: repeat(7, minmax(0, 1fr))
    gap: 2px

  :deep(.flatpickr-weekday)
    padding: 6px 0
    color: var(--ui-text-faint)
    font: var(--ui-type-caption)
    text-align: center

  :deep(.dayContainer), :deep(.flatpickr-days)
    outline: none

  :deep(.flatpickr-day)
    display: flex
    align-items: center
    justify-content: center
    height: 32px
    border-radius: var(--ui-radius-small)
    outline: none
    cursor: pointer

    &:hover, &:focus
      background-color: var(--ui-field)

    &.prevMonthDay, &.nextMonthDay
      color: var(--ui-text-faint)

    &.today
      box-shadow: inset 0 0 0 1px var(--ui-line-control)

    &.selected
      background-color: var(--ui-blue)
      box-shadow: none
      color: var(--ui-on-blue)

  :deep(.flatpickr-time)
    display: flex
    align-items: center
    gap: 2px
    padding: var(--ui-space-2) var(--ui-space-2)
    border-top: 1px solid var(--ui-line-strong)
    outline: none

    &::before
      content: "Time"
      margin: 0 var(--ui-space-2) 0 var(--ui-space-1)
      color: var(--ui-text-muted)
      font: var(--ui-type-small)

    .numInputWrapper
      width: 56px
</style>
