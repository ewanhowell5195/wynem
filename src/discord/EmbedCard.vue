<script setup>
  import { computed } from "vue"
  import { vPopupable } from "popupable-vue"
  import Markdown from "./Markdown.vue"
  import { altFor } from "./alts.js"

  const props = defineProps({ data: Object, untrusted: Boolean, placeholders: Array, roles: Object })

  const author = computed(() => props.data.author ?? (props.data.warning ? ["Warning!", "/assets/images/emojis/warn.webp"] : null))

  const isEmpty = computed(() => !(author.value || ["title", "description", "fields", "image", "footer", "timestamp", "thumbnail"].some(key => props.data[key])))

  const markdown = computed(() => ({ untrusted: props.untrusted, placeholders: props.placeholders, roles: props.roles }))

  const fieldRows = computed(() => {
    const rows = []
    for (const [i, field] of props.data.fields.entries()) {
      if (!field[2] || !props.data.fields[i - 1]?.[2] || rows.at(-1).length === 3) rows.push([])
      rows.at(-1).push(field)
    }
    return rows
  })
</script>

<template>
  <article v-if="!isEmpty" class="embed" :class="{ warning: data.warning, 'has-thumbnail': data.thumbnail }" :style="{ borderLeftColor: data.colour }">
    <div v-if="author" class="embed-author">
      <img v-if="author[1]" :src="author[1]" alt="">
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
    <img v-if="data.image" class="embed-image" :src="data.image" :alt="altFor(data.image)" v-popupable="{ noUpscale: true }">
    <div v-if="data.footer || data.timestamp" class="embed-footer">
      <img v-if="data.footer?.[1]" :src="data.footer[1]" alt="">
      <span>{{ data.footer?.[0] }}<span v-if="data.footer?.[0] && data.timestamp" class="embed-footer-separator">•</span>{{ data.timestamp }}</span>
    </div>
    <div v-if="data.thumbnail" class="embed-thumbnail">
      <img :src="data.thumbnail" :alt="altFor(data.thumbnail)" v-popupable="{ noUpscale: true }">
    </div>
  </article>
</template>

<style lang="stylus" scoped>
  @import "./embed.styl"

  @media (max-width: 767px)
    .embed.has-thumbnail
      grid-template-columns: minmax(0, 1fr) 56px

    .embed-field-row
      flex-wrap: wrap

    .embed-thumbnail img
      width: 56px
      height: 56px
</style>
