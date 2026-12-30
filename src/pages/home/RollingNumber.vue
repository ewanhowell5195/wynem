<script setup>
  import { ref, watch } from "vue"

  const props = defineProps({ value: String, rolled: Boolean })

  const active = ref(false)

  watch(() => props.value && props.rolled, ready => {
    if (ready) requestAnimationFrame(() => requestAnimationFrame(() => active.value = true))
  }, { immediate: true })
</script>

<template>
  <span class="rolling-number">
    <span class="value">{{ value }}</span>
    <span class="digits" aria-hidden="true">
      <template v-for="(char, index) in value" :key="index">
        <span v-if="char >= '0' && char <= '9'" class="digit"><span class="reel" :style="{ transform: `translateY(${active ? -char * 10 : 0}%)`, transitionDelay: `${index * 70}ms` }"><i v-for="n in 10" :key="n">{{ n - 1 }}</i></span></span>
        <span v-else>{{ char }}</span>
      </template>
    </span>
  </span>
</template>

<style lang="stylus" scoped>
  .rolling-number
    position: relative
    display: inline-flex
    font-variant-numeric: tabular-nums

  .value
    position: absolute
    width: 1px
    height: 1px
    overflow: hidden
    clip-path: inset(50%)
    white-space: nowrap

  .digits
    display: inline-flex
    height: 1.2em
    line-height: 1.2em
    overflow: hidden

  .digit
    display: block
    height: 1.2em

  .reel
    display: flex
    flex-direction: column
    transition: transform 1.5s cubic-bezier(.16, 1, .3, 1)

  i
    display: block
    height: 1.2em
    font-style: normal
    text-align: center

  @media (prefers-reduced-motion: reduce)
    .reel
      transition: none
</style>
