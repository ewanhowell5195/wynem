<script setup>
  import { computed } from "vue"

  defineOptions({ inheritAttrs: false })
  defineProps({ invalid: Boolean })

  const date = defineModel({ type: String })

  const local = computed(() => {
    if (!date.value) return ""
    const at = new Date(date.value)
    return new Date(at - at.getTimezoneOffset() * 60000).toISOString().slice(0, 16)
  })

  function change(e) {
    date.value = e.target.value ? new Date(e.target.value).toISOString() : ""
  }
</script>

<template>
  <div class="input" :class="{ invalid }">
    <input v-bind="$attrs" type="datetime-local" max="9999-12-31T23:59" :value="local" @change="change">
  </div>
</template>

<style lang="stylus" scoped>
  @import "../../styles/input.styl"

  input
    color-scheme: dark
</style>
