<script setup>
  import { computed } from "vue"
  import Emoji from "../../kit/Emoji.vue"
  import MultiSelect from "../../kit/MultiSelect.vue"
  import { customEmoji } from "../../lib/choices.js"
  import EmojiInput from "../settings/EmojiInput.vue"

  const MANY = 10

  const props = defineProps({ field: Object, invalid: Boolean })

  const picks = defineModel({ type: Array })

  const emojis = props.field.input === "emojis"
  const item = props.field.input === "roles" ? "role" : props.field.item
  const adding = `Add ${/^[aeiou]/.test(item) ? "an" : "a"} ${item}`

  const known = computed(() => props.field.options.concat(props.field.current ?? []))
  const options = computed(() => props.field.input === "roles" ? known.value.map(role => Object.assign({}, role, { colour: role.colour ?? "var(--ui-text-faint)" })) : known.value)
</script>

<template>
  <MultiSelect v-if="emojis" v-model="picks" :item="item" :max="field.max" :name-of="emoji => customEmoji(emoji)?.name ?? emoji">
    <template #entry="{ value }"><Emoji :emoji="value" /></template>
    <template #picker="{ add }"><EmojiInput :model-value="''" :options="field.options" :taken="picks" :invalid="invalid" :aria-label="field.label" :placeholder="adding" @update:model-value="add" /></template>
  </MultiSelect>
  <MultiSelect v-else v-model="picks" :options="options" :item="item" :max="field.max" :reorderable="field.ordered" :searchable="options.length > MANY" :invalid="invalid" :aria-label="field.label" :placeholder="adding" />
</template>
