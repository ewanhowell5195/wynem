<script setup>
  import { ref, shallowRef, computed } from "vue"
  import Icon from "../Icon.js"
  import { onClickOutside } from "../../lib/outside.js"

  const props = defineProps({ data: Object })

  const container = ref()
  const open = ref(false)
  const selected = shallowRef()

  const options = computed(() => (props.data.options ?? []).map(option => {
    if (typeof option === "string") return { label: option }
    if (Array.isArray(option)) return { label: option[0], description: option[1] }
    return option
  }))

  const isEntity = option => !!(option.user || option.role || option.channel)

  const searchable = computed(() => options.value.some(isEntity))

  const text = computed(() => {
    const option = selected.value
    if (!option) return props.data.placeholder
    return option.channel ? `# ${option.channel}` : option.user ?? option.role ?? option.label
  })

  function select(option) {
    selected.value = option
    open.value = false
  }

  onClickOutside(container, () => open.value = false)
</script>

<template>
  <div class="embed-select-container" ref="container">
    <div class="embed-select" :class="{ active: open, searchable }" @click="open = !open">
      <div :class="{ placeholder: !selected }">{{ text }}</div>
      <Icon name="drop" />
    </div>
    <div v-show="open" class="embed-select-options">
      <div v-for="option of options" :class="{ entity: isEntity(option), active: option === selected }" @click="select(option)">
        <template v-if="isEntity(option)">
          <img v-if="option.user" :src="option.avatar">
          <div v-if="option.role" class="entity-role" :style="{ color: option.colour }"><Icon name="role" /></div>
          <div v-if="option.channel" class="entity-channel"><Icon name="hash" /></div>
          <div class="entity-label">{{ option.user ?? option.role ?? option.channel }}</div>
          <div v-if="option.username" class="entity-sub">{{ option.username }}</div>
          <div v-if="option.members !== undefined" class="entity-members">
            <Icon name="person" />
            <div>{{ option.members }}</div>
          </div>
        </template>
        <template v-else>
          <img v-if="option.emoji" :src="`/assets/images/emojis/${option.emoji}.webp`">
          <div class="embed-select-option-label">
            <div>{{ option.label }}</div>
            <div v-if="option.description">{{ option.description }}</div>
          </div>
          <Icon name="select-check" />
        </template>
      </div>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  @import "../../styles/select.styl"

  .embed-select.active
    > svg
      transform: rotate(180deg)

    &.searchable
      border-color: var(--dc-blurple)
      outline: 2px solid var(--dc-blurple)
      outline-offset: -2px

  .embed-select-options
    position: absolute
    top: calc(100% + 8px)
    left: 0
    right: 0
    background-color: var(--dc-popout)
    border: 1px solid var(--dc-border)
    border-radius: 8px
    overflow: hidden auto
    max-height: 190px
    cursor: pointer
    user-select: none
    z-index: 2

    > div
      padding: 8px
      position: relative
      display: flex
      align-items: center

      &:hover
        background-color: var(--dc-secondary)

      > img
        width: 22px
        height: 22px
        margin-right: 8px

      > svg
        display: none
        color: var(--dc-blurple)
        position: absolute
        right: 8px
        top: 50%
        transform: translateY(-50%)
        width: 20px
        height: 20px

      &.active
        background-color: var(--dc-secondary-active)

        > svg
          display: initial

      &.entity
        height: 44px
        padding: 12px
        box-sizing: border-box
        gap: 8px
        white-space: nowrap

        > img
          width: 24px
          height: 24px
          border-radius: 50%
          margin-right: 0

  .entity-role, .entity-channel
    display: flex
    flex-shrink: 0

    svg
      width: 24px
      height: 24px

  .entity-channel
    color: var(--dc-text-soft)

  .entity-label
    font-size: 16px
    line-height: 20px
    color: var(--dc-text-soft)
    overflow: hidden
    text-overflow: ellipsis

  .entity-sub
    font-size: 16px
    line-height: 20px
    color: var(--dc-text-muted)
    margin-left: -4px
    overflow: hidden
    text-overflow: ellipsis

  .entity-members
    display: flex
    align-items: center
    gap: 4px
    color: var(--dc-text-muted)
    font-size: 16px
    line-height: 20px
    margin-left: -2px

    svg
      width: 16px
      height: 16px
      fill: currentColor

  .embed-select-option-label
    min-width: 0
    flex: 1
    padding-right: 26px

    > div:first-child
      font-size: 14px
      font-weight: 600
      line-height: 18px
      margin-bottom: 4px
      color: var(--color-text-white)
      white-space: nowrap
      text-overflow: ellipsis
      overflow: hidden

    > div:nth-child(2)
      font-size: 14px
      line-height: 18px
      color: var(--dc-text-soft)
</style>
