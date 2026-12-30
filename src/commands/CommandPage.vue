<script setup>
  import { computed } from "vue"
  import Icon from "../components/Icon.js"
  import Link from "../components/Link.vue"
  import { data, findCategory, pathToCategory } from "../lib/commands.js"
  import CommandArguments from "./CommandArguments.vue"
  import CommandFacts from "./CommandFacts.vue"
  import CommandHeading from "./CommandHeading.vue"
  import CommandList from "./CommandList.vue"
  import CommandText from "./CommandText.vue"
  import CommandUsage from "./CommandUsage.vue"
  import MoreInfo from "./MoreInfo.vue"
  import { categoryName } from "./names.js"

  const props = defineProps({ id: String })

  const nearby = 5

  const command = computed(() => data.value.commands[props.id])
  const description = computed(() => [command.value.description].flat())
  const siblings = computed(() => findCategory(command.value.category).commands)
  const related = computed(() => {
    const index = siblings.value.indexOf(props.id)
    return siblings.value.slice(index + 1).concat(siblings.value.slice(0, index)).slice(0, nearby).map(id => ({ id }))
  })
</script>

<template>
  <div class="command-page">
    <CommandHeading :title="id" :parents="command.category"><CommandText :text="description[0]" class="ui-large" /></CommandHeading>
    <div class="columns">
      <div class="main">
        <CommandUsage :command="command" />
        <div v-if="description.length > 1" class="about"><CommandText v-for="text in description.slice(1)" :key="text" :text="text" /></div>
        <CommandArguments :command="command" />
        <MoreInfo v-if="command.extra" :sections="command.extra" />
      </div>
      <aside><CommandFacts :id="id" :command="command" /></aside>
    </div>
    <section v-if="related.length" class="related">
      <div class="top">
        <h2 class="ui-heading">More in {{ categoryName(command.category.at(-1)) }}</h2>
        <Link v-if="siblings.length > nearby + 1" :to="pathToCategory(command.category)">View all {{ siblings.length }}<Icon name="arrow_right" /></Link>
      </div>
      <CommandList :items="related" />
    </section>
  </div>
</template>

<style lang="stylus" scoped>
  .columns
    display: grid
    grid-template-columns: minmax(0, 1fr) 208px
    gap: var(--ui-space-7)

  .main
    display: flex
    flex-direction: column
    gap: var(--ui-space-6)
    min-width: 0

  .about
    display: flex
    flex-direction: column
    gap: var(--ui-space-3)
    color: var(--ui-text-soft)

  .related
    margin-top: var(--ui-space-8)

  .top
    display: flex
    align-items: baseline
    justify-content: space-between
    gap: var(--ui-space-4)
    margin-bottom: var(--ui-space-3)

  h2
    margin: 0

  .top a
    display: flex
    align-items: center
    gap: var(--ui-space-1)
    flex: none
    color: var(--ui-blue-text)
    font: var(--ui-type-strong)
    text-decoration: none
    user-select: none

    &:hover
      text-decoration: underline

    svg
      width: 16px
      height: 16px
      fill: currentColor

  @container page (max-width: 760px)
    .columns
      grid-template-columns: minmax(0, 1fr)
</style>
