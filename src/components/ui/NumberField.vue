<script setup>
  import NumberInput from "./NumberInput.vue"
  import SliderInput from "./SliderInput.vue"

  defineOptions({ inheritAttrs: false })
  defineProps({ min: Number, max: Number })

  const number = defineModel({ type: Number })
</script>

<template>
  <SliderInput v-if="max - min <= 1000" v-model="number" :min="min" :max="max" v-bind="$attrs" />
  <div v-else class="wide"><NumberInput v-model="number" :min="min" :max="max" v-bind="$attrs" /></div>
</template>

<style lang="stylus" scoped>
  .wide :deep(label)
    height: 44px

    input
      text-align: left
</style>
