<script setup>
  import Icon from "../../components/Icon.js"

  defineProps({ block: Object })
</script>

<template>
  <div class="steps" :class="{ paired: block.items.length === 4, square: block.square, contain: block.contain }">
    <template v-for="(item, i) in block.items" :key="i">
      <Icon v-if="i" :name="block.signs?.[i - 1] ?? 'arrow_right'" class="sign" :class="{ arrow: !block.signs }" />
      <figure>
        <img :src="item.image" alt="">
        <figcaption v-if="item.name">{{ item.name }}</figcaption>
      </figure>
    </template>
  </div>
</template>

<style lang="stylus" scoped>
  .steps
    display: flex
    align-items: center
    gap: var(--ui-space-5)

  figure
    flex: 1
    min-width: 0
    margin: 0

  img
    display: block
    width: 100%
    aspect-ratio: 3 / 2
    border-radius: var(--ui-radius-panel)
    object-fit: cover

  .square img
    aspect-ratio: 1

  .contain img
    box-sizing: border-box
    padding: var(--ui-space-4)
    background-color: var(--ui-field)
    object-fit: contain

  figcaption
    margin-top: var(--ui-space-3)
    color: var(--ui-text-soft)
    font: var(--ui-type-strong)
    text-align: center

  .sign
    flex: none
    width: 28px
    height: 28px
    margin-bottom: var(--ui-space-7)
    fill: var(--ui-blue-text)

  @media (max-width: 767px)
    .steps
      flex-direction: column
      align-items: stretch
      gap: var(--ui-space-4)

    .sign
      align-self: center
      margin: 0

      &.arrow
        transform: rotate(90deg)

    .paired
      display: grid
      grid-template-columns: repeat(2, minmax(0, 1fr))

      .sign
        display: none
</style>
