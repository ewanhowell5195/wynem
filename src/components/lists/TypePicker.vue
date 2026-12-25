<script setup>
  import TypeIcon from "./TypeIcon.vue"
  import Link from "../Link.vue"

  defineProps({ types: Array, path: String })
</script>

<template>
  <div class="types">
    <Link v-for="type of types" :key="type.id" class="type" :to="`${path}/${type.id}`">
      <div class="picture"><TypeIcon :type="type.id" /></div>
      <div class="about">
        <div class="name">{{ type.name }}</div>
        <div class="description">{{ type.description }}</div>
      </div>
    </Link>
  </div>
</template>

<style lang="stylus" scoped>
  .types
    display: grid
    grid-template-columns: repeat(auto-fill, minmax(@css { min(100%, 300px) }, 1fr))
    gap: 16px

  .type
    display: flex
    align-items: flex-start
    gap: 16px
    padding: 20px
    border: 2px solid transparent
    border-radius: 10px
    background-color: var(--color-grey-light)
    box-shadow: var(--box-shadow)
    color: var(--color-text-white)
    text-decoration: none
    user-select: none
    transition: border-color .15s

    &:hover
      border-color: var(--color-blue)

  .picture
    display: flex
    flex-shrink: 0
    padding: 12px
    border-radius: 10px
    background-color: var(--color-blue-dark)

    svg
      width: 24px
      height: 24px
      fill: var(--color-text-white)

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
