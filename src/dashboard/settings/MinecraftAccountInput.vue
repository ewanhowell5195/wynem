<script setup>
  import { ref, watch } from "vue"
  import PlayerFace from "../../components/PlayerFace.vue"
  import TextInput from "../../kit/TextInput.vue"
  import { request } from "../../lib/account.js"

  const value = defineModel({ type: String })

  const skin = ref()

  async function findSkin(name, signal) {
    try {
      const found = await request(`/settings/minecraft-skin?${new URLSearchParams({ name })}`, { signal }).then(r => r.json())
      if (!signal.aborted) skin.value = found.url
    } catch (err) {
      if (signal.aborted) return
      console.error(err)
      skin.value = null
    }
  }

  watch(value, (text, before, onCleanup) => {
    const name = text.trim()
    if (!name) {
      skin.value = null
      return
    }
    const controller = new AbortController
    const timer = setTimeout(() => findSkin(name, controller.signal), before === undefined ? 0 : 300)
    onCleanup(() => {
      clearTimeout(timer)
      controller.abort()
    })
  }, { immediate: true })
</script>

<template>
  <TextInput v-model="value">
    <template #before><span class="face"><PlayerFace v-if="skin" :key="skin" :skin="skin" /></span></template>
  </TextInput>
</template>

<style lang="stylus" scoped>
  .face
    flex: none
    width: 26px
    height: 26px
    margin-left: -6px
    border-radius: var(--ui-radius-small)
    overflow: hidden
    background-color: var(--ui-button-hover)
</style>
