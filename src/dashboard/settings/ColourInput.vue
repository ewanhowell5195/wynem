<script setup>
  import { ref, computed } from "vue"
  import ColourPicker from "../../kit/ColourPicker.vue"

  defineProps({ default: String })

  const value = defineModel({ type: String })

  const picker = ref()

  defineExpose({ show: () => picker.value.show() })

  const colour = computed({
    get: () => value.value ? value.value.slice(1) : null,
    set: hex => value.value = hex ? `#${hex}` : ""
  })
</script>

<template>
  <ColourPicker ref="picker" v-model="colour" :default="$props.default?.slice(1)" />
</template>
