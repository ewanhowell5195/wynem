<script setup>
  import { ref, watch, onMounted } from "vue"
  import PlaceholderMenu from "./PlaceholderMenu.vue"
  import { insertText } from "../../lib/insert.js"

  defineOptions({ inheritAttrs: false })
  defineProps({ invalid: Boolean, inserts: Array, maxlength: Number })

  const text = defineModel({ type: String })
  const area = ref()

  function resize() {
    area.value.style.height = "0"
    area.value.style.height = `${area.value.scrollHeight}px`
  }

  watch(text, resize, { flush: "post" })
  onMounted(resize)
</script>

<template>
  <div class="input" :class="{ invalid }" @click.self="area.focus()">
    <textarea v-model="text" ref="area" v-bind="$attrs" :maxlength="maxlength" rows="1"></textarea>
    <div v-if="inserts || maxlength && text.length > maxlength * .8" class="bottom">
      <div class="count">{{ maxlength && text.length > maxlength * .8 ? `${text.length} / ${maxlength}` : "" }}</div>
      <PlaceholderMenu v-if="inserts" :items="inserts" @insert="insertText(area, $event)" />
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  @import "../../styles/input.styl"

  .input
    display: block
    height: auto
    padding: 10px 12px
    cursor: text

  textarea
    display: block
    width: 100%
    min-height: 60px
    max-height: 480px
    padding: 0
    border: none
    outline: none
    resize: none
    background: none
    color: inherit
    font: inherit
    line-height: 20px

    &::placeholder
      color: var(--dc-text-faint)

  .bottom
    display: flex
    align-items: center
    justify-content: flex-end
    gap: 12px
    margin: 4px -4px -2px 0
    cursor: default

  .count
    font-size: .85rem
    color: var(--dc-text-faint)
    user-select: none
</style>
