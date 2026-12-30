<script setup>
  import { ref } from "vue"
  import Button from "../../kit/Button.vue"
  import FilePicker from "../../kit/FilePicker.vue"
  import TextInput from "../../kit/TextInput.vue"
  import { pickFile, pickUrl } from "../../lib/images.js"
  import Problem from "../Problem.vue"

  const props = defineProps({ title: { type: String, default: "Choose an image" }, label: { type: String, default: "Image URL" }, check: Function })
  const emit = defineEmits(["pick"])

  const url = ref("")
  const busy = ref(false)
  const problem = ref()

  async function pick(choice) {
    busy.value = true
    problem.value = null
    const result = await choice
    busy.value = false
    const error = result.error ?? props.check?.(result)
    if (error) problem.value = error
    else emit("pick", result)
  }

  function onUrl() {
    if (url.value.trim() && !busy.value) pick(pickUrl(url.value.trim()))
  }
</script>

<template>
  <div class="image-picker">
    <FilePicker accept="image/*" :title="busy ? 'Opening...' : title" description="Or drop one here. Up to 8 MB and 4096x4096." :disabled="busy" @pick="pick(pickFile($event[0]))" />
    <div class="url">
      <TextInput v-model="url" placeholder="Or paste an image URL" :aria-label="label" @keydown.enter.prevent="onUrl" />
      <Button :disabled="busy || !url.trim()" @click="onUrl">Use URL</Button>
    </div>
    <Problem v-if="problem" :text="problem" />
  </div>
</template>

<style lang="stylus" scoped>
  .url
    display: flex
    gap: var(--ui-space-2)
    margin-top: var(--ui-space-3)

    > :first-child
      flex: 1
      min-width: 0
</style>
