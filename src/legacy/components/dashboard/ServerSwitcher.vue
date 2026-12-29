<script setup>
  import { ref, computed, nextTick } from "vue"
  import Icon from "../Icon.js"
  import Link from "../Link.vue"
  import ServerIcon from "./ServerIcon.vue"
  import { onClickOutside } from "../../lib/outside.js"

  const props = defineProps({ target: Object, targets: Array, section: String })

  const container = ref()
  const button = ref()
  const input = ref()
  const open = ref(false)
  const search = ref("")

  const searchable = computed(() => props.targets.length > 8)
  const shown = computed(() => props.targets.filter(target => target.name.toLowerCase().includes(search.value.toLowerCase().trim())))

  async function toggle() {
    open.value = !open.value
    search.value = ""
    await nextTick()
    input.value?.focus()
  }

  function close(event) {
    if (!open.value) return
    event.preventDefault()
    open.value = false
    button.value.focus()
  }

  onClickOutside(container, () => open.value = false)
</script>

<template>
  <div ref="container" class="switcher" @keydown.esc="close">
    <button ref="button" type="button" class="current" :aria-expanded="open" title="Switch server" @click="toggle">
      <ServerIcon :server="target" small />
      <span class="name">{{ target.name }}</span>
      <Icon name="drop" />
    </button>
    <div v-if="open" class="popout">
      <label v-if="searchable" class="filter">
        <Icon name="search" />
        <input ref="input" v-model="search" placeholder="Search servers..." spellcheck="false" autocomplete="off">
      </label>
      <div class="targets">
        <Link v-for="item of shown" :key="item.id" class="target" :class="{ selected: item.id === target.id }" :to="`/dashboard/${item.id}${section ? `/${section}` : ''}`" @click="open = false">
          <ServerIcon :server="item" small />
          <span class="name">{{ item.name }}</span>
          <Icon v-if="item.id === target.id" name="check" />
        </Link>
        <div v-if="!shown.length" class="none">No servers matched your search</div>
      </div>
      <Link class="target all" to="/dashboard" @click="open = false"><Icon name="grid" /><span class="name">All servers</span></Link>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .switcher
    position: relative

  .current, .target
    display: flex
    align-items: center
    gap: 12px
    width: 100%
    box-sizing: border-box
    border: none
    color: var(--color-text-white)
    font: inherit
    font-weight: 700
    text-align: left
    text-decoration: none
    cursor: pointer
    user-select: none
    transition: background-color .15s

  .current
    padding: 10px 12px
    border-radius: 10px
    background-color: var(--color-grey-light)

    &:hover
      background-color: var(--color-grey-lighter)

    > svg
      width: 18px
      height: 18px
      transition: transform .15s

    &[aria-expanded=true] > svg
      transform: rotate(180deg)

  svg
    flex-shrink: 0
    fill: var(--color-text-white)

  .name
    flex: 1
    min-width: 0
    white-space: nowrap
    overflow: hidden
    text-overflow: ellipsis

  .popout
    position: absolute
    top: calc(100% + 6px)
    left: 0
    right: 0
    z-index: 3
    overflow: hidden
    border: 2px solid var(--color-grey-lighter)
    border-radius: 10px
    background-color: var(--color-grey)
    box-shadow: 0 10px 20px var(--color-shadow)

  .targets
    max-height: min(400px, 50vh)
    overflow: hidden auto

  .target
    padding: 8px 10px

    &:hover
      background-color: var(--color-grey-lighter)

    > svg
      width: 18px
      height: 18px

  .selected
    background-color: var(--color-grey-light)

  .all
    padding: 12px
    border-top: 2px solid var(--color-grey-lighter)

  .none
    padding: 16px 12px
    text-align: center
    color: var(--dc-text-faint)

  .filter
    display: flex
    align-items: center
    gap: 8px
    padding: 0 12px
    border-bottom: 2px solid var(--color-grey-lighter)
    cursor: text

    svg
      width: 20px
      height: 20px
      fill: var(--dc-text-faint)

    input
      flex: 1
      min-width: 0
      height: 40px
      padding: 0
      border: none
      outline: none
      background: none
      font-size: 1rem

      &::placeholder
        color: var(--dc-text-faint)
</style>
