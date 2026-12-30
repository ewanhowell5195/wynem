<script setup>
  import { computed, watchEffect } from "vue"
  import { useRoute } from "vue-router"
  import { start } from "./router.js"
  import Legacy from "./legacy/App.vue"
  import Frame from "./frame/Frame.vue"
  import "./kit/tokens.styl"
  import "./kit/base.styl"

  const route = useRoute()
  const meta = computed(() => (route.matched.length ? route : start).meta)
  const legacy = computed(() => !!meta.value.legacy)

  watchEffect(() => document.documentElement.classList.toggle("legacy", legacy.value))
</script>

<template>
  <Legacy v-if="legacy" />
  <div v-else class="ui">
    <Frame v-if="meta.frame" :flush="meta.flush">
      <RouterView />
    </Frame>
    <RouterView v-else />
  </div>
</template>
