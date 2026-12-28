<script setup>
  import { ref, computed } from "vue"
  import EmbedPopover from "./EmbedPopover.vue"
  import EmbedText from "./EmbedText.vue"
  import EmbedUrlSlot from "./EmbedUrlSlot.vue"
  import Icon from "../Icon.js"
  import MessageFrame from "../discord/MessageFrame.vue"
  import ButtonsInput from "../lists/ButtonsInput.vue"
  import BotText from "../settings/BotText.vue"
  import Button from "../ui/Button.vue"
  import ColourInput from "../ui/ColourInput.vue"
  import DateInput from "../ui/DateInput.vue"
  import { MAX_CHARACTERS, countCharacters } from "../../lib/embed.js"
  import { errorsWithin } from "../../lib/fields.js"

  const props = defineProps({ fields: Array, values: Object, errors: { type: Object, default: () => ({}) }, hint: String, count: Number })
  const emit = defineEmits(["change"])

  const colourInput = ref()

  const byId = computed(() => Object.fromEntries(props.fields.map(field => [field.id, field])))
  const parts = computed(() => Object.fromEntries((byId.value.fields?.fields ?? []).map(field => [field.id, field])))
  const characters = computed(() => props.count ?? countCharacters(props.values))
  const timestamp = computed(() => props.values.timestamp && new Date(props.values.timestamp).toLocaleString([], { dateStyle: "short", timeStyle: "short" }))
  const problems = computed(() => Object.entries(props.errors).filter(([path]) => !path.startsWith("buttons.")).map(([path, text]) => ({ path, text: `${describe(path)}: ${text}` })))

  const rows = computed(() => {
    const rows = []
    for (const [index, field] of (props.values.fields ?? []).entries()) {
      if (!field.inline || !props.values.fields[index - 1]?.inline || rows.at(-1).length === 3) rows.push([])
      rows.at(-1).push({ field, index })
    }
    return rows
  })

  function describe(path) {
    const [id, index, part] = path.split(".")
    return id === "fields" && part ? `Field ${Number(index) + 1} ${part}` : byId.value[id]?.label ?? id
  }

  const change = (id, value) => emit("change", id, value)
  const setField = (index, part, value) => change("fields", props.values.fields.with(index, Object.assign({}, props.values.fields[index], { [part]: value })))
  const addField = () => change("fields", props.values.fields.concat({ name: "", value: "", inline: false }))
  const removeField = index => change("fields", props.values.fields.toSpliced(index, 1))

  function moveField(index, step) {
    const fields = Array.from(props.values.fields)
    fields.splice(index + step, 0, fields.splice(index, 1)[0])
    change("fields", fields)
  }

  function openColour() {
    // the click that opened the popover would close the picker again once it reaches document
    requestAnimationFrame(() => colourInput.value?.open())
  }
</script>

<template>
  <div class="embed-builder">
    <MessageFrame :data="{}">
      <article class="embed has-thumbnail" :style="{ borderLeftColor: values.colour || undefined }">
        <EmbedPopover class="bar" @open="openColour">
          <template #trigger="{ toggle, open }"><button type="button" class="bar-button" :class="{ open }" title="Embed colour" aria-label="Embed colour" :aria-expanded="open" @click="toggle"></button></template>
          <ColourInput ref="colourInput" :model-value="values.colour" @update:model-value="change('colour', $event)" />
        </EmbedPopover>
        <div class="embed-author">
          <EmbedUrlSlot v-if="values.author || values.authorImage" shape="author" :field="byId.authorImage" :invalid="!!errors.authorImage" :model-value="values.authorImage" @update:model-value="change('authorImage', $event)" />
          <EmbedText plain label="Author" :field="byId.author" :hint="hint" :invalid="!!errors.author" :model-value="values.author" @update:model-value="change('author', $event)" />
          <EmbedUrlSlot v-if="values.author || values.authorUrl" shape="link" :field="byId.authorUrl" :invalid="!!errors.authorUrl" :model-value="values.authorUrl" @update:model-value="change('authorUrl', $event)" />
        </div>
        <div class="embed-title" :class="{ linked: values.url }">
          <EmbedText label="Title" :field="byId.title" :hint="hint" :invalid="!!errors.title" :model-value="values.title" @update:model-value="change('title', $event)" />
          <EmbedUrlSlot v-if="values.title || values.url" shape="link" :field="byId.url" :invalid="!!errors.url" :model-value="values.url" @update:model-value="change('url', $event)" />
        </div>
        <div class="embed-description">
          <EmbedText label="Description" :field="byId.description" :hint="hint" :invalid="!!errors.description" :model-value="values.description" @update:model-value="change('description', $event)" />
          <slot name="description-end" />
        </div>
        <div v-if="byId.fields" class="embed-fields">
          <div v-for="(row, y) of rows" :key="y" class="embed-field-row">
            <div v-for="{ field, index } of row" :key="index" class="field">
              <div class="embed-field-name">
                <EmbedText label="Field name" placeholder="Name" :field="parts.name" :hint="hint" :invalid="!!errors[`fields.${index}.name`]" :model-value="field.name" @update:model-value="setField(index, 'name', $event)" />
                <EmbedPopover class="field-menu">
                  <template #trigger="{ toggle, open }"><button type="button" class="field-menu-button" :class="{ open }" title="Field options" aria-label="Field options" aria-haspopup="menu" :aria-expanded="open" @click="toggle"><Icon name="dots" /></button></template>
                  <template #default="{ close }">
                    <button type="button" class="menu-item" role="menuitemcheckbox" :aria-checked="!!field.inline" :title="parts.inline.description" @click="setField(index, 'inline', !field.inline)">Inline<Icon v-if="field.inline" name="check" /></button>
                    <button type="button" class="menu-item" role="menuitem" :disabled="!index" @click="close(), moveField(index, -1)">Move earlier</button>
                    <button type="button" class="menu-item" role="menuitem" :disabled="index === values.fields.length - 1" @click="close(), moveField(index, 1)">Move later</button>
                    <button type="button" class="menu-item danger" role="menuitem" @click="close(), removeField(index)">Remove</button>
                  </template>
                </EmbedPopover>
              </div>
              <div class="embed-field-value">
                <EmbedText label="Field value" placeholder="Value" :field="parts.value" :hint="hint" :invalid="!!errors[`fields.${index}.value`]" :model-value="field.value" @update:model-value="setField(index, 'value', $event)" />
              </div>
            </div>
          </div>
          <button v-if="values.fields.length < byId.fields.max" type="button" class="add-field" @click="addField"><Icon name="add" />Add field</button>
        </div>
        <EmbedUrlSlot class="embed-image" shape="image" label="Add image" :field="byId.image" :invalid="!!errors.image" :model-value="values.image" @update:model-value="change('image', $event)" />
        <div class="embed-footer">
          <EmbedUrlSlot v-if="values.footer || values.footerImage" shape="footer" :field="byId.footerImage" :invalid="!!errors.footerImage" :model-value="values.footerImage" @update:model-value="change('footerImage', $event)" />
          <EmbedText plain label="Footer" :field="byId.footer" :hint="hint" :invalid="!!errors.footer" :model-value="values.footer" @update:model-value="change('footer', $event)" />
          <span v-if="byId.timestamp" class="embed-footer-separator">•</span>
          <EmbedPopover v-if="byId.timestamp" class="timestamp">
            <template #trigger="{ toggle, open }"><button type="button" class="timestamp-button" :class="{ open, set: !!timestamp, invalid: !!errors.timestamp }" :aria-expanded="open" @click="toggle">{{ timestamp || "Add timestamp" }}</button></template>
            <template #default="{ close }">
              <div class="panel-name">{{ byId.timestamp.label }}</div>
              <DateInput :aria-label="byId.timestamp.label" :model-value="values.timestamp" @update:model-value="change('timestamp', $event)" @keydown.enter.prevent="close" />
              <div class="panel-buttons">
                <Button secondary @click="change('timestamp', new Date().toISOString())">Now</Button>
                <Button v-if="values.timestamp" danger @click="change('timestamp', '')">Remove</Button>
              </div>
            </template>
          </EmbedPopover>
        </div>
        <EmbedUrlSlot class="embed-thumbnail" shape="thumbnail" label="Thumbnail" :field="byId.thumbnail" :invalid="!!errors.thumbnail" :model-value="values.thumbnail" @update:model-value="change('thumbnail', $event)" />
      </article>
      <ButtonsInput v-if="byId.buttons" class="buttons" :field="byId.buttons" :errors="errorsWithin(errors, 'buttons.')" :model-value="values.buttons" @update:model-value="change('buttons', $event)" />
    </MessageFrame>
    <div class="status">
      <div class="problems">
        <BotText v-for="problem of problems" :key="problem.path" class="error" role="alert" :text="problem.text" />
      </div>
      <div class="count" :class="{ over: characters > MAX_CHARACTERS }">{{ characters.toLocaleString() }} / {{ MAX_CHARACTERS.toLocaleString() }}</div>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  @import "../../styles/embed.styl"
  @import "../../styles/dashed.styl"

  .embed-builder
    display: flex
    flex-direction: column
    gap: 12px

  .embed-container
    max-width: none
    margin: 0

  .embed
    position: relative
    width: 100%

    :deep(.panel), :deep(.panel *), :deep(.tools), :deep(.tools *)
      white-space: normal
      overflow-wrap: normal

  .embed .bar
    position: absolute
    top: -1px
    bottom: -1px
    left: -4px

    :deep(.panel)
      top: 8px
      left: 16px

  .bar-button
    width: 12px
    padding: 0
    border: none
    border-radius: 4px 0 0 4px
    background: none
    cursor: pointer

    &:hover, &.open
      box-shadow: inset 4px 0 rgba(255, 255, 255, .35)

  .embed-author
    color: var(--color-text-white)
    font-size: 14px
    line-height: 22px
    font-weight: 600

  .embed .embed-title
    display: flex
    align-items: flex-start
    gap: 8px

    &.linked
      color: var(--dc-link)

  .embed-field-row
    flex-wrap: wrap

  .embed-field-row > .field
    flex: 1 1 96px
    min-width: 96px

  .embed-field-name
    display: flex
    align-items: flex-start
    gap: 8px

  .field-menu
    flex-shrink: 0
    margin-left: auto

    :deep(.panel)
      left: auto
      right: 0
      gap: 2px
      width: max-content
      min-width: 160px
      padding: 6px

  .field-menu-button
    display: flex
    align-items: center
    justify-content: center
    width: 22px
    height: 22px
    padding: 0
    border: none
    border-radius: 4px
    background: none
    color: var(--dc-text-faint)
    cursor: pointer
    user-select: none
    transition: color .1s, background-color .1s

    &:hover, &.open
      background-color: var(--dc-secondary-hover)
      color: var(--dc-text-soft)

    svg
      width: 16px
      height: 16px
      fill: currentColor

  .menu-item
    display: flex
    align-items: center
    justify-content: space-between
    gap: 16px
    padding: 6px 8px
    border: none
    border-radius: 4px
    background: none
    color: var(--color-text-white)
    font: inherit
    text-align: left
    cursor: pointer
    user-select: none

    &:hover:not(:disabled)
      background-color: var(--color-grey-lighter)

    &:disabled
      opacity: .35
      cursor: default

    &.danger
      color: var(--dc-required)

    svg
      width: 16px
      height: 16px
      fill: currentColor

  .add-field
    align-self: flex-start
    display: flex
    align-items: center
    gap: 6px
    height: 28px
    padding: 0 10px
    dashed-outline()
    border-radius: 4px
    background: none
    color: var(--dc-text-faint)
    font: inherit
    cursor: pointer
    user-select: none
    transition: color .1s

    &:hover
      color: var(--dc-text-soft)

    svg
      width: 14px
      height: 14px
      fill: currentColor

  .embed .embed-image
    cursor: auto

  .embed-footer-separator
    margin: 0

  .timestamp
    flex-shrink: 0

  .timestamp-button
    padding: 0 6px
    dashed-outline()
    border-radius: 4px
    background: none
    color: var(--dc-text-faint)
    font: inherit
    cursor: pointer
    user-select: none
    transition: color .1s

    &:hover, &.open
      color: var(--dc-text-soft)

    &.set
      color: inherit

      &::before
        display: none

      &:hover, &.open
        box-shadow: inset 0 0 0 1px var(--dc-blurple)

    &.invalid
      color: var(--dc-required)

  .panel-name
    font-weight: 700

  .panel-buttons
    display: flex
    gap: 8px

    .button
      padding: 6px 16px
      box-shadow: none

  .buttons
    margin-top: 8px

    :deep(.row button), > :deep(button)
      min-height: 32px
      padding: 3px 11px
      border: 1px solid var(--dc-border-subtle)
      border-radius: 8px
      background-color: var(--dc-secondary)
      color: var(--color-text-white)
      font-size: 14px
      font-weight: 500
      line-height: 18px

      &:hover
        background-color: var(--dc-secondary-hover)

    :deep(.row .add), > :deep(.add)
      dashed-outline()
      border-radius: 4px
      background: none
      color: var(--dc-text-faint)

      &:hover
        background: none
        color: var(--dc-text-soft)

    :deep(svg)
      width: 16px
      height: 16px

  .status
    display: flex
    align-items: flex-start
    justify-content: space-between
    gap: 16px

  .problems
    flex: 1
    display: flex
    flex-direction: column
    gap: 4px

  .error
    color: var(--dc-required)

  .count
    flex-shrink: 0
    font-size: .85rem
    color: var(--dc-text-faint)
    white-space: nowrap
    user-select: none

    &.over
      color: var(--dc-required)
</style>
