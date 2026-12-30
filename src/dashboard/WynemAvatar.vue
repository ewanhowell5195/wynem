<script setup>
  import { ref, watch, onMounted } from "vue"
  import { drawWynemLogo } from "../lib/wynemLogo.js"

  const props = defineProps({ avatar: [String, Object] })

  const canvas = ref()
  const picture = ref()

  function loadPicture(url) {
    const image = new Image
    image.referrerPolicy = "no-referrer"
    image.onload = () => {
      if (props.avatar.image === url) picture.value = image
    }
    image.src = url
  }

  function draw() {
    if (canvas.value) drawWynemLogo(canvas.value, props.avatar.colours, picture.value)
  }

  watch(() => props.avatar.image, url => {
    picture.value = null
    if (url) loadPicture(url)
  }, { immediate: true })

  onMounted(() => watch([() => props.avatar, picture], draw, { immediate: true, flush: "post" }))
</script>

<template>
  <canvas v-if="avatar.colours" ref="canvas" class="wynem-avatar" role="img" aria-label="Avatar preview"></canvas>
  <img v-else class="wynem-avatar" :src="avatar" alt="Wynem's avatar">
</template>

<style lang="stylus" scoped>
  .wynem-avatar
    display: block
    border-radius: 50%
</style>
