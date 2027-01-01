<script setup>
  import { computed, ref } from "vue"
  import Icon from "../components/Icon.js"
  import Badge from "../kit/Badge.vue"
  import ChoiceBar from "../kit/ChoiceBar.vue"
  import ArgumentDetails from "./ArgumentDetails.vue"
  import ArgumentType from "./ArgumentType.vue"
  import { typeIcon } from "./names.js"

  const props = defineProps({ command: Object })

  const kinds = [{ value: "slash", label: "Slash" }, { value: "prefix", label: "Prefix" }]

  const stored = import.meta.env.SSR ? null : localStorage.getItem("commandType")
  const chosen = ref(stored === "prefix" ? "prefix" : "slash")
  const kind = computed({
    get: () => chosen.value,
    set(value) {
      chosen.value = value
      localStorage.setItem("commandType", value)
    }
  })

  const shown = computed(() => props.command.slashArguments && kind.value === "slash" ? props.command.slashArguments : props.command.arguments ?? [])
  const hasImage = computed(() => shown.value.some(option => option.type === "Image" && option.required))
</script>

<template>
  <section v-if="command.arguments || command.slashArguments">
    <div class="top">
      <h2 class="ui-heading">Arguments</h2>
      <ChoiceBar v-if="command.slashArguments" v-model="kind" :options="kinds" label="Command type" />
    </div>
    <ul v-if="shown.length" class="arguments ui-level-2">
      <li v-for="option in shown" :key="option.name">
        <Icon :name="typeIcon(option.type)" />
        <div class="title">
          <code>{{ option.name }}</code>
          <ArgumentType :option="option" />
          <Badge v-if="option.required" type="info">Required</Badge>
        </div>
        <div class="about">
          <p v-if="option.description">{{ option.description }}</p>
          <ArgumentDetails v-if="option.details" :details="option.details" />
        </div>
      </li>
    </ul>
    <p v-else class="none">This has no arguments as a {{ kind }} command.</p>
    <p v-if="hasImage" class="note">Images can be an attachment, URL, member, emoji, or sticker. Leave the image blank to use one from a previous message.<template v-if="command.slash && (kind === 'slash' || !command.slashArguments)"> Slash commands have two options for each image: one ending in <code class="ui-code">-file</code> for uploads, and one ending in <code class="ui-code">-string</code> for everything else.</template></p>
  </section>
</template>

<style lang="stylus" scoped>
  .top
    display: flex
    align-items: center
    justify-content: space-between
    gap: var(--ui-space-4)
    margin-bottom: var(--ui-space-3)

  h2, p
    margin: 0

  ul
    margin: 0
    padding: 0
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-surface)
    list-style: none

  li
    display: grid
    grid-template-columns: 18px 150px minmax(0, 1fr)
    gap: var(--ui-space-2) var(--ui-space-3)
    padding: var(--ui-space-4) var(--ui-space-5)

    & + li
      border-top: 1px solid var(--ui-line)

    p
      color: var(--ui-text)

  svg
    width: 18px
    height: 18px
    fill: var(--ui-blue-text)

  .title
    display: flex
    flex-direction: column
    align-items: flex-start
    gap: var(--ui-space-1)

    code
      font: var(--ui-type-code)
      font-size: 14px
      font-weight: 500
      overflow-wrap: anywhere

  .about
    display: flex
    flex-direction: column
    gap: var(--ui-space-3)

  @media (max-width: 767px)
    li
      grid-template-columns: 18px minmax(0, 1fr)
      padding: var(--ui-space-4)

    .title
      flex-flow: wrap
      align-items: center
      gap: var(--ui-space-1) var(--ui-space-2)

    .about
      grid-column: 2

      &:empty
        display: none

  .none
    color: var(--ui-text-muted)

  .note
    margin-top: var(--ui-space-3)
    color: var(--ui-text-muted)
    font: var(--ui-type-small)
</style>
