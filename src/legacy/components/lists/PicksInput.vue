<script setup>
  import { computed } from "vue"
  import EmojiInput from "../settings/EmojiInput.vue"
  import Chip from "../ui/Chip.vue"
  import Emoji from "../ui/Emoji.vue"
  import Select from "../ui/Select.vue"
  import { customEmoji, findOption } from "../../lib/choices.js"

  const props = defineProps({ field: Object, invalid: Boolean })

  const picks = defineModel({ type: Array })

  const emojis = props.field.input === "emojis"
  const adding = `Add ${/^[aeiou]/.test(props.field.item) ? "an" : "a"} ${props.field.item}`

  const available = computed(() => props.field.options.concat(props.field.current ?? []).filter(option => !picks.value.includes(option.value)))
  const nameOf = value => emojis ? customEmoji(value)?.name ?? value : findOption(props.field, value).label
</script>

<template>
  <div class="picks">
    <div v-if="picks.length" class="chips">
      <Chip v-for="(value, i) of picks" :key="value" :name="nameOf(value)" @remove="picks = picks.toSpliced(i, 1)"><Emoji v-if="emojis" :emoji="value" /><template v-else>{{ nameOf(value) }}</template></Chip>
    </div>
    <div class="add">
      <EmojiInput v-if="emojis && picks.length < field.max" :model-value="''" :options="field.options" :taken="picks" :invalid="invalid" :label="field.label" :placeholder="adding" @update:model-value="picks = picks.concat($event)" />
      <Select v-else-if="picks.length < field.max" :model-value="''" :options="available" :invalid="invalid" :label="field.label" :placeholder="adding" @update:model-value="picks = picks.concat($event)" />
      <span class="count">{{ picks.length }} of {{ field.max }}</span>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .picks
    display: flex
    flex-direction: column
    gap: 8px

  .chips
    display: flex
    flex-wrap: wrap
    gap: 6px

  .add
    display: flex
    align-items: center
    gap: 12px

    > :first-child:not(.count)
      flex: 1
      min-width: 0

  .count
    flex-shrink: 0
    font-size: .9rem
    color: var(--dc-text-faint)
</style>
