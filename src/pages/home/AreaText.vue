<script setup>
  import Icon from "../../components/Icon.js"

  defineProps({ area: Object })
</script>

<template>
  <div>
    <Icon class="badge" :name="area.icon" />
    <h3 class="ui-heading">{{ area.name }}<Icon class="go" name="arrow_up_right" /></h3>
    <p>{{ area.text }}</p>
  </div>
</template>

<style lang="stylus" scoped>
  .badge
    display: block
    width: 40px
    height: 40px
    padding: var(--ui-space-2)
    border-radius: var(--ui-radius)
    background-color: var(--ui-blue-tint)
    fill: var(--ui-blue-text)

  h3
    display: flex
    align-items: center
    gap: var(--ui-space-2)
    margin: var(--ui-space-4) 0 0

  p
    margin: var(--ui-space-2) 0 0
    color: var(--ui-text-muted)
    font: var(--ui-type-body)
    line-height: 1.55

  .go
    flex: none
    width: 18px
    height: 18px
    fill: var(--ui-text-faint)
    transition: fill var(--ui-speed)
</style>
