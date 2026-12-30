<script setup>
  import { computed } from "vue"

  const props = defineProps({ text: String, tag: { type: String, default: "p" } })

  const parts = computed(() => props.text.split(/`([^`]+)`/))
</script>

<template>
  <component :is="tag" class="bot-text"><template v-for="(part, index) in parts"><code v-if="index % 2" class="ui-code">{{ part }}</code><template v-else>{{ part }}</template></template></component>
</template>

<style lang="stylus" scoped>
  .bot-text
    margin: 2px 0 0
    font: var(--ui-type-small)
    color: var(--ui-text-muted)
    white-space: pre-line
    overflow-wrap: anywhere

  code
    display: inline-block
    max-width: 100%
    white-space: pre-wrap
</style>
