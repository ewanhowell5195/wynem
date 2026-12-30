<script setup>
  import { computed } from "vue"
  import Icon from "../components/Icon.js"
  import { permissionName } from "./names.js"
  import { usage } from "./usage.js"

  const props = defineProps({ id: String, command: Object })

  const locations = { server: "Servers only", dm: "Direct messages only" }

  const facts = computed(() => {
    const { permissions, botPermissions, location, cooldown = 1 } = props.command
    return [
      { name: "You require", values: permissions?.map(permissionName) },
      { name: "Wynem requires", values: botPermissions?.map(permissionName) },
      { name: "Works in", values: location && [locations[location]] },
      { name: "Cooldown", values: [`${cooldown.toLocaleString("en")} second${cooldown === 1 ? "" : "s"}`] },
      { name: "Times used", values: usage.value?.total[props.id] && [usage.value.total[props.id].toLocaleString("en")] }
    ].filter(fact => fact.values)
  })
</script>

<template>
  <dl class="command-facts">
    <div v-for="fact in facts" :key="fact.name">
      <dt>{{ fact.name }}</dt>
      <dd v-for="value in fact.values" :key="value">{{ value }}</dd>
    </div>
    <div v-if="command.aliases" class="aliases">
      <dt>Prefix aliases</dt>
      <dd><code v-for="alias in command.aliases" :key="alias" class="ui-code">{{ alias }}</code></dd>
    </div>
    <div v-if="command.links">
      <dt>Links</dt>
      <dd v-for="[label, url] in command.links" :key="url"><a :href="url" target="_blank" rel="noopener">{{ label }}<Icon name="arrow_up_right" /></a></dd>
    </div>
  </dl>
</template>

<style lang="stylus" scoped>
  .command-facts
    display: flex
    flex-direction: column
    gap: var(--ui-space-5)
    margin: 0

  dt
    margin-bottom: var(--ui-space-1)
    color: var(--ui-text-faint)
    font: var(--ui-type-caption)

  dd
    margin: 0
    color: var(--ui-text-soft)

  .aliases dd
    display: flex
    flex-wrap: wrap
    gap: var(--ui-space-1)
    padding-top: 2px

  a
    display: inline-flex
    align-items: center
    gap: var(--ui-space-1)
    color: var(--ui-blue-text)
    text-decoration: none

    &:hover
      text-decoration: underline

    svg
      width: 14px
      height: 14px
      fill: currentColor

  @container page (max-width: 760px)
    .command-facts
      flex-flow: row wrap
      gap: var(--ui-space-5) var(--ui-space-7)

    .aliases
      flex-basis: 100%
</style>
