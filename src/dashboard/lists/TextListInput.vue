<script setup>
  import { computed, inject } from "vue"
  import TagInput from "../../kit/TagInput.vue"
  import { cleanText, textProblem } from "../../lib/validate.js"
  import BotText from "../BotText.vue"
  import Problem from "../Problem.vue"

  defineOptions({ inheritAttrs: false })
  const props = defineProps({ field: Object, errors: { type: Object, default: () => ({}) }, invalid: Boolean })

  const items = defineModel({ type: Array })

  const checkText = inject("checkText", (field, text) => textProblem(text, field))

  const separators = computed(() => [",", " "].filter(character => new RegExp(props.field.invalidChars ?? "[, ]").test(character)).join(""))
</script>

<template>
  <TagInput v-model="items" v-bind="$attrs" :max="field.max" :placeholder="field.placeholder" :separators="separators" :clean="text => cleanText(text, field)" :check="text => checkText(field, text)" :invalid="invalid" :invalid-tags="Object.keys(errors).map(Number)">
    <template #error="{ error }"><BotText class="error" tag="span" :text="error" /></template>
  </TagInput>
  <Problem v-for="error in errors" :text="error" />
</template>

<style lang="stylus" scoped>
  .error
    color: inherit
</style>
