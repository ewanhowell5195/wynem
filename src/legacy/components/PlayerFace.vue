<script setup>
  import { onMounted, ref } from "vue"

  const props = defineProps({ skin: String })
  const canvas = ref()

  function isLegacyHatSolid(img) {
    if (img.height !== 32) return false
    const legacy = new OffscreenCanvas(32, 32).getContext("2d")
    legacy.drawImage(img, -32, 0)
    return legacy.getImageData(0, 0, 32, 32).data.every((value, i) => i % 4 !== 3 || value >= 128)
  }

  onMounted(() => {
    const img = new Image
    img.crossOrigin = "anonymous"
    img.onload = () => {
      const ctx = canvas.value?.getContext("2d")
      if (!ctx) return
      ctx.drawImage(img, 8, 8, 8, 8, 0, 0, 8, 8)
      if (!isLegacyHatSolid(img)) ctx.drawImage(img, 40, 8, 8, 8, 0, 0, 8, 8)
    }
    img.src = props.skin
  })
</script>

<template>
  <canvas ref="canvas" width="8" height="8" aria-hidden="true"></canvas>
</template>

<style lang="stylus" scoped>
  canvas
    display: block
    width: 100%
    height: 100%
    image-rendering: pixelated
    user-select: none
</style>
