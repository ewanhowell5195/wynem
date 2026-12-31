<script setup>
  import MessageFrame from "./MessageFrame.vue"
  import ComponentItems from "./ComponentItems.vue"

  defineProps({
    data: Object,
    outline: Boolean
  })
</script>

<template>
  <MessageFrame :data="data" :outline="outline">
    <div class="cv2"><ComponentItems :items="data.components" /></div>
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
