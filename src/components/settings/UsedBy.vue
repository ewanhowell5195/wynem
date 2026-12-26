<script setup>
  import Icon from "../Icon.js"

  defineProps({ commands: Array })
</script>

<template>
  <div class="used-by">
    <span>Used by</span>
    <a v-for="command of commands" :key="command.name" :href="`/commands/prefix/${command.path}`" target="_blank" :title="`View the ${command.name} command`"><Icon name="slash" />{{ command.name }}</a>
  </div>
</template>

<style lang="stylus" scoped>
  .used-by
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: 6px
    margin-top: 8px
    font-size: .9rem
    color: var(--dc-text-faint)

  a
    display: flex
    align-items: center
    gap: 5px
    padding: 3px 8px
    border-radius: 6px
    background-color: var(--color-grey-lighter)
    font-weight: 700
    color: var(--dc-text-soft)
    text-decoration: none
    user-select: none

    &:hover
      background-color: var(--color-blue)
      color: var(--color-text-white)

      svg
        fill: var(--color-text-white)

  svg
    width: 14px
    height: 14px
    fill: var(--dc-text-soft)
</style>
