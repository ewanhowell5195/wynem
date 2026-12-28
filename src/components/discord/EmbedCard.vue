<script setup>
  import { computed } from "vue"
  import Markdown from "./Markdown.vue"

  const props = defineProps({ data: Object, untrusted: Boolean, placeholders: Array })

  const author = computed(() => props.data.author ?? (props.data.warning ? ["Warning!", "/assets/images/emojis/warn.webp"] : null))

  const isEmpty = computed(() => !(author.value || ["title", "description", "fields", "image", "footer", "timestamp", "thumbnail"].some(key => props.data[key])))

  const markdown = computed(() => ({ untrusted: props.untrusted, placeholders: props.placeholders }))

  const fieldRows = computed(() => {
    if (props.data.fieldRows) return props.data.fieldRows
    const rows = []
    for (const field of props.data.fields) {
      if (!rows.length || !field[2]) rows.push([])
      rows[rows.length - 1].push(field)
    }
    return rows
  })
</script>

<template>
  <article v-if="!isEmpty" class="embed" :class="{ warning: data.warning, 'has-thumbnail': data.thumbnail }" :style="{ borderLeftColor: data.colour }">
    <div v-if="author" class="embed-author">
      <img v-if="author[1]" :src="author[1]">
      <a v-if="author[2]" :href="author[2]" target="_blank">{{ author[0] }}</a>
      <span v-else>{{ author[0] }}</span>
    </div>
    <div v-if="data.title && data.url" class="embed-title"><Markdown tag="a" v-bind="markdown" :href="data.url" target="_blank" :text="data.title" /></div>
    <Markdown v-else-if="data.title" class="embed-title" v-bind="markdown" :text="data.title" />
    <Markdown v-if="data.description" class="embed-description" v-bind="markdown" :text="data.description" />
    <div v-if="data.fields" class="embed-fields">
      <div v-for="row of fieldRows" class="embed-field-row">
        <div v-for="field of row">
          <Markdown class="embed-field-name" v-bind="markdown" :text="field[0]" />
          <Markdown class="embed-field-value" v-bind="markdown" :text="field[1]" />
        </div>
      </div>
    </div>
    <img v-if="data.image" class="embed-image" :src="data.image" data-popupable>
    <div v-if="data.footer || data.timestamp" class="embed-footer">
      <img v-if="data.footer?.[1]" :src="data.footer[1]">
      <span>{{ data.footer?.[0] }}<span v-if="data.footer?.[0] && data.timestamp" class="embed-footer-separator">•</span>{{ data.timestamp }}</span>
    </div>
    <div v-if="data.thumbnail" class="embed-thumbnail">
      <img :src="data.thumbnail" data-popupable>
    </div>
  </article>
</template>

<style lang="stylus" scoped>
  .embed
    background-color: var(--dc-surface)
    margin-top: 2px
    border-radius: 4px
    border: 1px solid var(--dc-border)
    border-left: 4px solid var(--color-blue)
    font-size: 14px
    line-height: 18px
    color: var(--dc-text)
    max-width: 521px
    padding: 2px 16px 16px 12px
    box-sizing: border-box
    display: grid
    grid-template-columns: minmax(0, 1fr)

    :deep(*)
      white-space: pre-wrap
      overflow-wrap: anywhere

    &.has-thumbnail
      grid-template-columns: minmax(0, 1fr) 80px
      column-gap: 16px

  .embed :deep(a)
    color: var(--dc-link)
    text-decoration: none

    &:hover
      text-decoration: underline

  .embed ~ .embed
    margin-top: 4px

  .warning
    border-left-color: #DD2E44

  .embed-author
    margin-top: 8px
    display: flex
    align-items: center
    gap: 8px

    img
      width: 24px
      height: 24px
      border-radius: 50%

    span, a
      color: var(--color-text-white)
      font-size: 14px
      line-height: 22px
      font-weight: 600

  .embed-title
    font-size: 16px
    line-height: 22px
    margin-top: 8px
    font-weight: 600
    color: var(--color-text-white)
    display: block

    a&, > a
      color: var(--dc-link)
      text-decoration: none

      &:hover
        text-decoration: underline

  .embed-description
    margin-top: 8px

  .embed-fields
    display: flex
    flex-direction: column
    gap: 8px
    margin-top: 8px

  .embed-field-row
    display: flex
    gap: 8px

    > div
      flex: 1 1 auto
      min-width: 0

  .embed-field-name
    font-weight: 600
    color: var(--color-text-white)
    margin-bottom: 2px

  .embed-field-value
    min-width: 0

  .embed-image
    border-radius: 4px
    margin-top: 16px
    max-width: @css { min(400px, 100vw - 172px) }
    max-height: 300px
    cursor: pointer

  .embed-thumbnail
    grid-column: 2
    grid-row: 1 / 8
    margin-top: 8px

    img
      width: 80px
      height: 80px
      border-radius: 4px
      object-fit: cover
      cursor: pointer

  .embed-footer
    grid-column: 1 / -1
    margin-top: 8px
    font-size: 12px
    line-height: 16px
    font-weight: 500
    display: flex
    align-items: center
    gap: 8px

    img
      width: 20px
      height: 20px
      border-radius: 50%

  .embed-footer-separator
    margin: 0 4px
</style>
