<script setup>
  import Icon from "../components/Icon.js"

  defineProps({ commands: Array })
</script>

<template>
  <div class="used-by">
    <span>Used by</span>
    <a v-for="command in commands" :key="command.name" :href="`/commands/prefix/${command.path}`" target="_blank" :title="`View the ${command.name} command`"><Icon name="slash" />{{ command.name }}</a>
  </div>
</template>

<style lang="stylus" scoped>
  .used-by
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: 6px
    margin-top: var(--ui-space-2)
    font: var(--ui-type-small)
    color: var(--ui-text-faint)

  a
    display: flex
    align-items: center
    gap: var(--ui-space-1)
    padding: 2px var(--ui-space-2)
    border-radius: var(--ui-radius)
    background-color: var(--ui-button)
    color: var(--ui-text-soft)
    font-weight: 500
    text-decoration: none
    user-select: none
    transition: background-color var(--ui-speed), color var(--ui-speed)

    &:hover
      background-color: var(--ui-button-hover)
      color: var(--ui-text)

    &:focus-visible
      outline: none
      box-shadow: 0 0 0 3px var(--ui-blue-ring)

  svg
    width: 14px
    height: 14px
    fill: currentColor
</style>
