<script setup>
  import { ref, computed } from "vue"
  import TextInput from "./TextInput.vue"
  import { onClickOutside } from "../../lib/outside.js"

  defineOptions({ inheritAttrs: false })
  const props = defineProps({ suggestions: Array })

  const text = defineModel({ type: String })

  const container = ref()
  const open = ref(false)
  const active = ref(-1)

  const shown = computed(() => {
    const query = text.value.toLowerCase().trim()
    return props.suggestions.includes(query) ? props.suggestions : props.suggestions.filter(suggestion => suggestion.includes(query))
  })

  function show() {
    open.value = true
    active.value = -1
  }

  function choose(suggestion) {
    text.value = suggestion
    open.value = false
  }

  function onKey(e) {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]
    if (e.key === "Tab") open.value = false
    else if (step && shown.value.length) {
      e.preventDefault()
      if (!open.value) show()
      active.value = Math.max(-1, Math.min(active.value + step, shown.value.length - 1))
    } else if (open.value && e.key === "Escape") {
      e.preventDefault()
      open.value = false
    } else if (open.value && e.key === "Enter" && shown.value[active.value]) {
      e.preventDefault()
      choose(shown.value[active.value])
    }
  }

  onClickOutside(container, () => open.value = false)
</script>

<template>
  <div ref="container" class="suggest" @focusin="show" @input="show" @keydown="onKey">
    <TextInput v-model="text" v-bind="$attrs" role="combobox" :aria-expanded="open && shown.length > 0" />
    <div v-if="open && shown.length" class="suggestions" role="listbox">
      <div v-for="(suggestion, i) of shown" :key="suggestion" class="suggestion" :class="{ active: i === active }" role="option" :aria-selected="suggestion === text" @pointerdown.prevent @mousedown.prevent @click="choose(suggestion)" @pointermove="active = i">{{ suggestion }}</div>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .suggest
    position: relative

  .suggestions
    position: absolute
    top: calc(100% + 6px)
    left: 0
    right: 0
    z-index: 3
    max-height: 230px
    overflow: hidden auto
    border: 2px solid var(--color-grey-lighter)
    border-radius: 8px
    background-color: var(--color-grey)
    box-shadow: 0 10px 20px var(--color-shadow)

  .suggestion
    padding: 10px 12px
    overflow-wrap: anywhere
    cursor: pointer
    user-select: none

    &.active
      background-color: var(--color-grey-lighter)
</style>
