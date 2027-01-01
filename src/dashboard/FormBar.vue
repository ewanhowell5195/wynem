<script setup>
  import Button from "../kit/Button.vue"
  import SaveBar from "../kit/SaveBar.vue"

  defineProps({ form: String, message: { type: String, default: "You have unsaved changes" }, reset: { type: String, default: "Reset" }, submit: { type: String, default: "Save" }, saving: Boolean, failed: Boolean, blocked: Number })
  defineEmits(["reset"])
</script>

<template>
  <SaveBar :key="blocked" class="form-bar" :class="{ blocked }" role="status" :message="failed ? 'Your changes could not be saved. Please try again.' : message">
    <Button small secondary danger :disabled="saving" @click="$emit('reset')">{{ reset }}</Button>
    <Button small submit :form="form" :loading="saving">{{ submit }}</Button>
  </SaveBar>
</template>

<style lang="stylus" scoped>
  .form-bar
    position: sticky
    bottom: var(--ui-space-5)
    z-index: 5
    margin-top: auto
    animation: appear .2s

  .blocked
    border-color: var(--ui-red)
    animation: blocked .4s

  @keyframes appear
    from
      opacity: 0
      transform: translateY(12px)

  @keyframes blocked
    20%, 60%
      transform: translateX(-8px)
    40%, 80%
      transform: translateX(8px)

  @media (max-width: 480px)
    .form-bar :deep(.actions)
      flex: 1

      .button
        flex: 1

  @media (prefers-reduced-motion: reduce)
    .form-bar
      animation: none
</style>
