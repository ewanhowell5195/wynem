<script setup>
  import { ref, watch, onMounted } from "vue"
  import { drawWynemLogo } from "../lib/wynemLogo.js"

  const props = defineProps({ colours: Array, image: String })

  const canvas = ref()
  const picture = ref()

  function loadPicture(url) {
    const image = new Image
    image.referrerPolicy = "no-referrer"
    image.onload = () => {
      if (props.image === url) picture.value = image
    }
    image.src = url
  }

  watch(() => props.image, url => {
    picture.value = null
    if (url) loadPicture(url)
  }, { immediate: true })

  onMounted(() => watch([() => props.colours.slice(), picture], () => drawWynemLogo(canvas.value, props.colours, picture.value), { immediate: true }))
</script>

<template>
  <canvas ref="canvas" role="img" aria-label="Avatar preview"></canvas>
</template>
