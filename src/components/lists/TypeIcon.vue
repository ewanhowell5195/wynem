<script setup>
  import Icon from "../Icon.js"

  defineProps({ type: String })

  const icons = { text: "message", embed: "embed", buttons: "buttons", image: "image", code: "code" }
</script>

<template>
  <Icon :name="icons[type] ?? 'slash'" />
</template>
