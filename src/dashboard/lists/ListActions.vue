<script setup>
  import { computed } from "vue"
  import Button from "../../kit/Button.vue"
  import { newPath } from "../../lib/lists.js"

  const props = defineProps({ details: Object, path: String })

  const can = action => props.details.actions.includes(action)
  const hasRoom = computed(() => props.details.entries.length < props.details.limit)
</script>

<template>
  <Button v-if="can('import') && hasRoom" secondary icon="download" :to="`${path}/import`">Import</Button>
  <Button v-if="can('add') && hasRoom" icon="add" :to="newPath(path, details)">New {{ details.item }}</Button>
</template>
