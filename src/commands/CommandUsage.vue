<script setup>
  import { computed, ref } from "vue"
  import Icon from "../components/Icon.js"
  import IconButton from "../kit/IconButton.vue"

  const props = defineProps({ command: Object })

  const copied = ref()
  let timer

  const ways = computed(() => {
    const { prefix, slash, arguments: options, slashArguments } = props.command
    return [
      slash && { id: "slash", name: "Slash", text: `/${slash}`, options: slashArguments ?? options },
      prefix && { id: "prefix", name: "Prefix", text: `e!${prefix}`, options }
    ].filter(Boolean)
  })

  async function copy(way) {
    await navigator.clipboard.writeText(way.text)
    copied.value = way.id
    clearTimeout(timer)
    timer = setTimeout(() => copied.value = undefined, 1500)
  }
</script>

<template>
  <div class="command-usage ui-level-2">
    <div v-for="way in ways" :key="way.id" class="way">
      <span class="name">{{ way.name }}</span>
      <code><b>{{ way.text }}</b><template v-for="option in way.options" :key="option.name">{{ " " }}<span :class="{ required: option.required }">[{{ option.name }}]</span></template></code>
      <IconButton small :icon="copied === way.id ? 'check-bold' : 'copy'" :label="copied === way.id ? 'Copied' : `Copy ${way.text}`" @click="copy(way)" />
    </div>
    <div v-if="command.context" class="way">
      <span class="name">Right-click</span>
      <span class="steps">{{ command.context.type === "user" ? "Member" : "Message" }}<Icon name="arrow_right" />Apps<Icon name="arrow_right" /><b>{{ command.context.name }}</b></span>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .command-usage
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-surface)

  .way
    display: grid
    grid-template-columns: 88px minmax(0, 1fr) auto
    align-items: center
    gap: var(--ui-space-1) var(--ui-space-4)
    min-height: 54px
    padding: var(--ui-space-2) var(--ui-space-3) var(--ui-space-2) var(--ui-space-5)

    & + .way
      border-top: 1px solid var(--ui-line)

  .name
    color: var(--ui-text-muted)
    font: var(--ui-type-small)

  code
    color: var(--ui-text-faint)
    font: var(--ui-type-code)
    font-size: 14px
    line-height: 1.5
    overflow-wrap: anywhere

  .required
    color: var(--ui-text-soft)

  b
    color: var(--ui-text)
    font-weight: 500

  .steps
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: var(--ui-space-1)
    color: var(--ui-text-soft)

    b
      font-weight: 600

    svg
      width: 16px
      height: 16px
      fill: var(--ui-text-faint)

  @media (max-width: 560px)
    .way
      grid-template-columns: minmax(0, 1fr) auto
      padding: var(--ui-space-3) var(--ui-space-3) var(--ui-space-3) var(--ui-space-4)

    .name
      grid-column: 1 / -1
</style>
