<script setup>
  import { useRoute } from "vue-router"
  import Button from "../ui/Button.vue"

  defineProps({ field: Object })
  defineOptions({ inheritAttrs: false })

  const { id } = useRoute().params
</script>

<template>
  <div class="link">
    <span>{{ field.count }} of {{ field.limit }}</span>
    <Button :to="`/dashboard/${id}/${field.page}`">Manage</Button>
  </div>
</template>

<style lang="stylus" scoped>
  .link
    display: flex
    align-items: center
    gap: 16px

  .link > span
    color: var(--dc-text-muted)

  .button
    min-width: 72px

  @media only screen and (max-width: 480px)
    .link
      flex-direction: column
      gap: 6px
</style>
