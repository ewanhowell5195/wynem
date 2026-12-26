<script setup>
  import { computed } from "vue"
  import BotText from "./BotText.vue"
  import UsedBy from "./UsedBy.vue"
  import { findInput } from "./inputs.js"

  const props = defineProps({ field: Object, name: String, description: String, commands: Array, error: Object, errors: Object, stacked: Boolean, hideName: Boolean })

  const value = defineModel()

  const problem = computed(() => props.error?.description ?? props.error?.title)
  const input = computed(() => findInput(props.field))
</script>

<template>
  <div class="field" :class="{ inline: input?.inline, stacked: stacked || hideName || input?.wide?.(field) }">
    <div v-if="!hideName || description" class="about">
      <div v-if="!hideName" class="name">{{ name }}</div>
      <BotText v-if="description" class="description" :text="description" />
      <UsedBy v-if="commands" :commands="commands" />
      <a v-if="field.link" :href="field.link.url" target="_blank">{{ field.link.text }}</a>
    </div>
    <div class="control">
      <component :is="input.component" v-if="input" v-model="value" v-bind="input.props(field, name, errors)" :invalid="input.inline ? null : !!error" />
      <div v-else class="description">This setting can't be changed here yet</div>
      <BotText v-if="problem" class="error" role="alert" :text="problem" />
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .field
    display: flex
    align-items: center
    gap: 12px 32px

  .about
    flex: 1
    min-width: 0

  .name
    font-size: 1.1rem
    font-weight: 700

  .description
    margin-top: 4px
    color: var(--dc-text-muted)

  .control
    width: @css { min(320px, 55%) }
    flex-shrink: 0

  .inline .control
    width: auto

  a
    display: inline-block
    margin-top: 4px
    color: var(--dc-link)

  .stacked:not(.inline)
    flex-direction: column
    align-items: stretch

    .control
      width: auto

  .error
    margin-top: 8px
    color: var(--dc-required)

  @media only screen and (max-width: 768px)
    .field:not(.inline)
      flex-direction: column
      align-items: stretch

      .control
        width: auto
</style>
