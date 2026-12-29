<script setup>
  import BotText from "./BotText.vue"
  import UsedBy from "./UsedBy.vue"

  defineProps({ name: String, description: String, commands: Array, link: Object, stacked: Boolean, inline: Boolean })
</script>

<template>
  <div class="field" :class="{ inline, stacked: stacked || !name, short: !description }">
    <div v-if="name || description" class="about">
      <div v-if="name" class="name">{{ name }}</div>
      <BotText v-if="description" class="description" :text="description" />
      <UsedBy v-if="commands" :commands="commands" />
      <a v-if="link" :href="link.url" target="_blank">{{ link.text }}</a>
    </div>
    <div class="control"><slot /></div>
  </div>
</template>

<style lang="stylus" scoped>
  .field
    display: grid
    grid-template-columns: minmax(0, 5fr) minmax(0, 6fr)
    align-items: start
    gap: 12px 48px
    --control-justify: flex-end
    --control-direction: row-reverse

  .stacked
    grid-template-columns: minmax(0, 1fr)
    --control-justify: flex-start
    --control-direction: row

  .stacked.inline
    grid-template-columns: minmax(0, 1fr) auto
    align-items: center
    column-gap: 32px

  .name
    font-size: 1.1rem
    font-weight: 700

  .description
    margin-top: 4px
    color: var(--dc-text-muted)

  .short:not(.stacked, .inline) .name
    padding-top: 11px

  .control
    min-width: 0

  .inline .control
    display: flex
    flex-direction: column
    align-items: flex-end
    text-align: right

  a
    display: inline-block
    margin-top: 4px
    color: var(--dc-link)

  @container dashboard (max-width: 700px)
    .field:not(.inline)
      grid-template-columns: minmax(0, 1fr)
      --control-justify: flex-start
      --control-direction: row

      .name
        padding-top: 0

    .inline
      grid-template-columns: minmax(0, 1fr) auto
      column-gap: 32px
</style>
