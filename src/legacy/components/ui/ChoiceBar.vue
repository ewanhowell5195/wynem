<script setup>
  defineProps({ options: Array, label: String })

  const value = defineModel({ type: [String, Boolean] })
</script>

<template>
  <div class="bar" role="group" :aria-label="label">
    <button v-for="option of options" :key="option.value" type="button" :class="{ active: option.value === value }" :aria-pressed="option.value === value" @click="value = option.value">{{ option.label }}</button>
  </div>
</template>

<style lang="stylus" scoped>
  .bar
    display: inline-flex
    padding: 3px
    border-radius: 8px
    background-color: var(--color-grey)

  button
    padding: 8px 14px
    border: none
    border-radius: 6px
    background: none
    color: var(--dc-text-soft)
    font: inherit
    font-weight: 700
    cursor: pointer
    user-select: none
    transition: background-color .15s

    &:hover
      color: var(--color-text-white)

    &.active
      background-color: var(--color-blue)
      color: var(--color-text-white)

  @media only screen and (max-width: 480px)
    button
      padding: 8px 10px
      font-size: 14px
</style>
