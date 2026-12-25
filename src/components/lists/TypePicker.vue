<script setup>
  import Icon from "../Icon.js"
  import Link from "../Link.vue"
  import Card from "../ui/Card.vue"

  defineProps({ types: Array, path: String })
</script>

<template>
  <Card class="types">
    <Link v-for="type of types" :key="type.id" class="type" :to="`${path}/${type.id}`">
      <div class="about">
        <div class="name">{{ type.name }}</div>
        <div class="description">{{ type.description }}</div>
      </div>
      <Icon name="arrow_right" />
    </Link>
  </Card>
</template>

<style lang="stylus" scoped>
  .types
    overflow: hidden

  .type
    display: flex
    align-items: center
    gap: 16px
    padding: 16px 20px
    color: var(--color-text-white)
    text-decoration: none
    user-select: none
    transition: background-color .15s

    & + &
      border-top: 1px solid var(--color-grey-lighter)

    &:hover
      background-color: var(--color-grey-lighter)

    svg
      width: 20px
      height: 20px
      flex-shrink: 0
      fill: var(--dc-text-faint)

  .about
    flex: 1
    min-width: 0

  .name
    font-size: 1.1rem
    font-weight: 700

  .description
    margin-top: 4px
    color: var(--dc-text-muted)
</style>
