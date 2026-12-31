<script setup>
  import { computed } from "vue"
  import { useRoute } from "vue-router"
  import { start } from "./router.js"
  import Frame from "./frame/Frame.vue"
  import "./kit/tokens.styl"
  import "./kit/base.styl"

  const route = useRoute()
  const meta = computed(() => (route.matched.length ? route : start).meta)
</script>

<template>
  <div class="ui">
    <Frame v-if="meta.frame">
      <RouterView />
    </Frame>
    <RouterView v-else />
  </div>
</template>
