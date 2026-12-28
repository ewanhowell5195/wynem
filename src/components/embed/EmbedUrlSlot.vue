<script setup>
  import { ref, computed, watch } from "vue"
  import EmbedPopover from "./EmbedPopover.vue"
  import Icon from "../Icon.js"
  import TextInput from "../ui/TextInput.vue"
  import { isImageUrl, toUrl } from "../../lib/messages.js"

  const props = defineProps({ field: Object, shape: String, label: String, invalid: Boolean })

  const url = defineModel({ type: String })
  const broken = ref(false)

  const isLink = props.shape === "link"
  const image = computed(() => !isLink && isImageUrl(url.value) && !broken.value ? toUrl(url.value) : undefined)
  const failed = computed(() => !isLink && !!url.value && !image.value)
  const icon = computed(() => isLink ? "url" : failed.value ? "warning" : "image")
  const text = computed(() => props.label && failed.value ? "Image can't be shown" : props.label)

  watch(url, () => broken.value = false)
</script>

<template>
  <EmbedPopover class="url-slot" :class="shape">
    <template #trigger="{ toggle, open }">
      <button type="button" class="slot" :class="{ open, invalid, set: !!url, filled: !!image }" :title="field.label" :aria-label="field.label" :aria-expanded="open" @click="toggle">
        <img v-if="image" :src="image" alt="" referrerpolicy="no-referrer" @error="broken = true">
        <template v-else>
          <Icon :name="icon" />
          <span v-if="text">{{ text }}</span>
        </template>
      </button>
    </template>
    <template #default="{ close }">
      <div class="name">{{ field.label }}</div>
      <TextInput v-model="url" clearable :placeholder="field.placeholder" :maxlength="field.maxLength" :aria-label="field.label" @keydown.enter.prevent="close" />
      <div v-if="field.description" class="about">{{ field.description }}</div>
    </template>
  </EmbedPopover>
</template>

<style lang="stylus" scoped>
  @import "../../styles/dashed.styl"

  .url-slot
    flex-shrink: 0

  .slot
    display: flex
    align-items: center
    justify-content: center
    gap: 8px
    box-sizing: border-box
    padding: 0
    dashed-outline()
    background: none
    color: var(--dc-text-faint)
    font: inherit
    font-size: 14px
    font-weight: 400
    line-height: 18px
    cursor: pointer
    user-select: none
    transition: color .1s, background-color .1s

    &:hover, &.open
      color: var(--dc-text-soft)

    &.open
      box-shadow: inset 0 0 0 1px var(--dc-blurple)

    &.invalid
      color: var(--dc-required)

    &.filled:hover, &.filled.open
      box-shadow: 0 0 0 2px var(--dc-blurple)

    &.open::before, &.filled::before
      display: none

    svg
      width: 16px
      height: 16px
      flex-shrink: 0
      fill: currentColor

    img
      display: block
      width: 100%
      height: 100%
      object-fit: cover

  .author .slot, .footer .slot
    overflow: hidden
    border-radius: 50%

    &::before
      mask-image: dash-round

  .author .slot
    width: 24px
    height: 24px

    svg
      width: 14px
      height: 14px

  .footer .slot
    width: 20px
    height: 20px

    svg
      width: 12px
      height: 12px

  .thumbnail .slot
    overflow: hidden
    width: 80px
    height: 80px
    border-radius: 4px
    flex-direction: column
    gap: 4px
    font-size: 12px
    line-height: 14px

    img
      object-fit: contain
      object-position: top right

  .url-slot.image
    display: flex
    max-width: 100%

    .slot
      overflow: hidden
      width: 100%
      min-width: 200px
      height: 48px
      border-radius: 4px

      &.filled
        width: auto
        min-width: 0
        height: auto

      img
        width: auto
        height: auto
        max-width: 100%
        max-height: 300px
        object-fit: contain

  .link .slot
    width: 22px
    height: 22px
    border-radius: 4px
    box-shadow: none

    &::before
      display: none

    &:hover, &.open
      background-color: var(--dc-secondary-hover)

    &.set
      color: var(--dc-link)

    &.invalid
      color: var(--dc-required)

  .name
    font-weight: 700

  .about
    font-size: .9rem
    color: var(--dc-text-muted)
</style>
