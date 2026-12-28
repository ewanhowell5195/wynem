<script setup>
  import { computed } from "vue"
  import MessageFrame from "./MessageFrame.vue"
  import ComponentItems from "./ComponentItems.vue"

  const props = defineProps({
    data: Object,
    outline: Boolean
  })

  const legacyTypes = ["section", "separator", "row", "select", "gallery", "image", "file"]

  // legacy format: data.components was the contents of a single container, with data.colour as accent
  const isLegacy = computed(() => !props.data.topLevel && props.data.components.every(item => typeof item === "string" || legacyTypes.includes(item.type)))

  const items = computed(() => isLegacy.value ? [{ type: "container", accent: props.data.colour ?? true, components: props.data.components }] : props.data.components)
</script>

<template>
  <MessageFrame :data="data" :outline="outline">
    <div class="cv2"><ComponentItems :items="items" /></div>
  </MessageFrame>
</template>

<style lang="stylus" scoped>
  .cv2
    display: flex
    flex-direction: column
    gap: 8px
    width: fit-content
    max-width: @css { min(600px, 100%) }
    margin-top: 2px
    font-size: 16px
    line-height: 22px
    color: var(--dc-text)
    --cv2-small-size: 14px
    --cv2-small-line: 19.25px

    :deep(.small)
      font-size: var(--cv2-small-size)
      line-height: var(--cv2-small-line)

    :deep(.embed-select-container)
      margin-top: 0
</style>
