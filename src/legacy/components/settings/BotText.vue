<script setup>
  import { computed } from "vue"

  const props = defineProps({ text: String })

  const parts = computed(() => props.text.split(/`([^`]+)`/))
</script>

<template>
  <div class="bot-text"><template v-for="(part, i) of parts"><code v-if="i % 2">{{ part }}</code><template v-else>{{ part }}</template></template></div>
</template>

<style lang="stylus" scoped>
  .bot-text
    white-space: pre-line
    overflow-wrap: anywhere

  code
    padding: 1px 4px
    border-radius: 4px
    background-color: var(--color-inset, var(--color-grey))
    font-family: var(--font-code)
    font-size: .9em
    white-space: pre-wrap
</style>
