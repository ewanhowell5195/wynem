<script setup>
  import { reactive } from "vue"
  import Icon from "../Icon.js"
  import Markdown from "./Markdown.vue"
  import ColourPicker from "./ColourPicker.vue"
  import DiscordSelect from "./DiscordSelect.vue"
  import ModalOption from "./ModalOption.vue"

  const props = defineProps({ data: Object })

  const toOption = option => {
    const [label, description, checked] = [option].flat()
    return { label, description, checked: !!checked }
  }

  function parseRow(row) {
    if (typeof row === "string") return { type: "text", text: row }
    if (Array.isArray(row)) return { type: "input", label: row[0], placeholder: row[1], required: row[2], long: !!row[3], maxLength: row[3] }
    if (row.checkbox !== undefined) return { type: "checkbox", option: toOption([row.label, row.description, row.checkbox]) }
    const { label, description, required } = row
    if (row.select) return { type: "select", label, description, required, select: row.select }
    if (row.colour) return { type: "colour", label, description, required }
    if (row.file) return { type: "file", label, description, required, count: +row.file }
    if (row.checkboxes || row.radios) return { type: "options", label, description, required, radio: !!row.radios, options: (row.checkboxes ?? row.radios).map(toOption) }
    return Object.assign({ type: "input" }, row)
  }

  const rows = reactive(props.data.rows.map(parseRow))

  function toggle(row, option) {
    if (row.radio) for (const other of row.options) other.checked = other === option
    else option.checked = !option.checked
  }

  function clear(row) {
    for (const option of row.options) option.checked = false
  }
</script>

<template>
  <div class="modal-container">
    <div class="modal-top">
      <img src="/assets/images/logo/logo.webp">
      <div>{{ data.title }}</div>
      <div class="modal-close"><Icon name="close-large" /></div>
    </div>
    <div class="modal">
      <div class="modal-warning">
        <Icon name="warning" />
        <div>This form will be submitted to <b>Wynem</b>. Do not share passwords or other sensitive information.</div>
      </div>
      <template v-for="row of rows">
        <Markdown v-if="row.type === 'text'" class="modal-text" :text="row.text" />
        <ModalOption v-else-if="row.type === 'checkbox'" :option="row.option" @click="toggle(row, row.option)" />
        <div v-else class="modal-row">
          <div class="modal-row-title">{{ row.label }}<span v-if="row.required">*</span></div>
          <div v-if="row.description" class="modal-row-description">{{ row.description }}</div>
          <DiscordSelect v-if="row.type === 'select'" :data="row.select" />
          <ColourPicker v-else-if="row.type === 'colour'" />
          <div v-else-if="row.type === 'file'" class="modal-file-upload">
            <Icon name="upload" />
            <div>Drop files here or <span>browse</span></div>
            <div>Upload {{ row.count > 1 ? `up to ${row.count} files` : "a file" }} under 500 MB.</div>
          </div>
          <template v-else-if="row.type === 'options'">
            <div class="modal-option-group">
              <ModalOption v-for="option of row.options" :option="option" :radio="row.radio" @click="toggle(row, option)" />
            </div>
            <div v-if="row.radio && !row.required && row.options.some(option => option.checked)" class="modal-clear" @click="clear(row)">Clear selection</div>
          </template>
          <div v-else class="modal-row-input-container">
            <textarea v-if="row.long" class="modal-row-input long" :placeholder="row.placeholder" rows="3" :maxlength="row.maxLength ?? 128"></textarea>
            <input v-else class="modal-row-input" :placeholder="row.placeholder" :maxlength="row.maxLength ?? 128">
          </div>
        </div>
      </template>
    </div>
    <div class="modal-bottom">
      <div class="modal-cancel">Cancel</div>
      <div class="modal-submit">Submit</div>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .modal-container
    border-radius: 12px
    border: 1px solid var(--dc-border)
    background-color: var(--dc-surface)
    max-width: 480px
    box-sizing: border-box
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.24)
    margin-bottom: 24px
    padding: 8px 0 16px
    font-size: 16px
    color: var(--dc-text)

  .modal-top
    padding: 16px 24px 8px
    display: flex
    position: relative
    gap: 12px
    align-items: center

    > img
      width: 24px
      height: 24px
      border-radius: 50%

    > div:first-of-type
      font-size: 24px
      font-weight: 600
      line-height: 32px
      color: var(--color-text-white)
      margin-right: 32px

  .modal-close
    position: absolute
    width: 40px
    height: 40px
    top: -1px
    right: 7px
    border-radius: 8px
    display: flex
    align-items: center
    justify-content: center
    cursor: pointer
    transition: background-color .05s ease-in

    svg
      width: 20px
      height: 20px
      fill: var(--dc-text-soft)
      transition: fill .05s ease-in

    &:hover
      background-color: var(--dc-secondary-hover)
      transition: background-color .15s ease-out

      svg
        fill: var(--color-text-white)
        transition: fill .15s ease-out

    &:active
      background-color: var(--dc-secondary-active)

  .modal
    padding: 0 24px
    margin-top: 16px
    display: flex
    flex-direction: column
    gap: 24px

  .modal-warning
    display: flex
    gap: 8px
    margin-bottom: -8px
    padding: 12px
    border: 1px solid rgba(249, 162, 0, .32)
    border-radius: 8px
    background-color: var(--dc-warn-bg)
    font-size: 14px
    line-height: 18px

    svg
      width: 16px
      height: 16px
      margin-top: 1px
      flex-shrink: 0
      fill: var(--dc-warn)

    b
      font-weight: 600

  .modal-row-title
    font-size: 16px
    font-weight: 500
    line-height: 20px
    letter-spacing: .32px
    color: var(--color-text-white)
    margin-bottom: 8px

    > span
      color: var(--dc-required)
      padding-left: 4px

  .modal-row-description
    font-size: 14px
    line-height: 20px
    margin-bottom: 8px

  .modal-row :deep(.embed-select-container)
    width: 100%

  .modal-text
    font-size: 16px
    line-height: 22px
    white-space: pre-wrap
    overflow-wrap: anywhere

  .modal-file-upload
    border: 1px solid var(--dc-border-strong)
    background-color: var(--dc-input-bg)
    border-radius: 8px
    padding: 24px 12px
    display: flex
    flex-direction: column
    align-items: center
    gap: 8px
    cursor: pointer
    user-select: none

    svg
      width: 20px
      height: 20px
      fill: var(--color-text-white)

    > div
      font-size: 16px
      line-height: 20px
      color: var(--dc-text-muted)

      span
        color: var(--dc-link)

        &:hover
          text-decoration: underline

    > div:last-child
      font-size: 12px
      line-height: 16px

  .modal-option-group
    padding: 8px 0 4px
    display: flex
    flex-direction: column
    gap: 16px

  .modal-clear
    display: flex
    align-items: center
    width: fit-content
    height: 32px
    margin: 4px 0 0 auto
    padding: 0 11px
    box-sizing: border-box
    border: 1px solid var(--dc-border-subtle)
    border-radius: 8px
    background-color: var(--dc-secondary)
    color: var(--color-text-white)
    font-size: 14px
    font-weight: 500
    line-height: 18px
    cursor: pointer
    user-select: none
    transition: background-color .05s ease-in

    &:hover
      background-color: var(--dc-secondary-hover)
      transition: background-color .15s ease-out

    &:active
      background-color: var(--dc-secondary-active)

  .modal-row-input-container
    position: relative

  .modal-row-input
    background-color: var(--dc-input-bg)
    border: 1px solid var(--dc-border-strong)
    border-radius: 8px
    padding: 0 12px
    height: 40px
    font-size: 16px
    width: 100%
    color: var(--dc-text)
    outline: none
    box-sizing: border-box
    transition: border-color .1s

    &::placeholder
      color: var(--dc-text-faint)

    &:focus
      border-color: var(--dc-blurple)
      outline: 2px solid var(--dc-blurple)
      outline-offset: -2px

    &.long
      resize: none
      height: 90px
      padding: 12px 10px
      font-family: var(--font)
      line-height: 20px

      &::-webkit-scrollbar
        border: none
        background: none
        width: 14px
        height: 14px

      &::-webkit-scrollbar-thumb
        background-color: var(--color-grey-dark)

      &::-webkit-scrollbar-thumb, &::-webkit-scrollbar-track
        border-radius: 7px
        background-clip: padding-box
        border: 3px solid transparent

      &::-webkit-scrollbar-track
        background-color: var(--color-grey-light)

  .modal-bottom
    padding: 24px 24px 8px
    display: flex
    gap: 8px

    > div
      flex: 1
      height: 40px
      display: flex
      justify-content: center
      align-items: center
      font-size: 16px
      font-weight: 500
      border-radius: 8px
      box-sizing: border-box
      cursor: pointer
      user-select: none
      transition: background-color .05s ease-in

      &:hover
        transition: background-color .15s ease-out

  .modal-cancel
    background-color: var(--dc-secondary)
    border: 1px solid var(--dc-border-subtle)

    &:hover
      background-color: var(--dc-secondary-hover)

    &:active
      background-color: var(--dc-secondary-active)

  .modal-submit
    background-color: var(--dc-blurple)
    border: 1px solid var(--dc-border-light)

    &:hover
      background-color: var(--dc-blurple-hover)

    &:active
      background-color: var(--dc-blurple-active)
</style>
