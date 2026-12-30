<script setup>
  import { computed } from "vue"
  import EmojiPicker from "../../kit/EmojiPicker.vue"
  import { useChoices } from "../../lib/choices.js"

  const props = defineProps({ options: Array })

  const emoji = defineModel({ type: String })

  const { choices, empty } = useChoices("emojis")

  const groups = computed(() => (props.options.length ? [{ name: "This server", options: props.options }] : []).concat({ name: "Everything else", options: choices.value }))
</script>

<template>
  <EmojiPicker v-model="emoji" :groups="groups" :empty="empty" />
</template>
