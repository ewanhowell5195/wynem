<script setup>
  import Button from "../ui/Button.vue"

  defineProps({
    form: String,
    text: { type: String, default: "You have unsaved changes" },
    reset: { type: String, default: "Reset" },
    submit: { type: String, default: "Save" },
    saving: Boolean,
    failed: Boolean,
    blocked: Number
  })
  defineEmits(["reset"])
</script>

<template>
  <div class="save-bar" :class="{ blocked }" :key="blocked" role="status">
    <div class="text">{{ failed ? "Couldn't save your changes. Please try again." : text }}</div>
    <Button secondary :disabled="saving" @click="$emit('reset')">{{ reset }}</Button>
    <Button submit :form="form" :disabled="saving">{{ saving ? "Saving…" : submit }}</Button>
  </div>
</template>

<style lang="stylus" scoped>
  .save-bar
    position: fixed
    bottom: 20px
    left: 20px
    right: 20px
    z-index: 0
    display: flex
    flex-wrap: wrap
    align-items: center
    justify-content: flex-end
    gap: 12px
    max-width: 800px
    margin: 0 auto
    padding: 12px 12px 12px 20px
    box-sizing: border-box
    border: 2px solid var(--color-grey-lighter)
    border-radius: 10px
    background-color: var(--color-grey-dark)
    box-shadow: 0 10px 20px var(--color-shadow)

  .text
    flex: 1 1 200px
    font-weight: 700

  .button
    min-width: 72px
    padding: 10px 16px
    box-shadow: none

  .blocked
    animation: blocked .4s

  .blocked
    border-color: var(--dc-required)

  @media only screen and (max-width: 480px)
    .save-bar
      padding: 16px

    .text
      flex-basis: 100%

    .button
      flex: 1

  @keyframes blocked
    20%, 60%
      transform: translateX(-8px)
    40%, 80%
      transform: translateX(8px)

  @media (prefers-reduced-motion: reduce)
    .blocked
      animation: none
</style>
