<script setup>
  import { watch, nextTick } from "vue"
  import { useRouter } from "vue-router"
  import { analytics } from "../lib/utils.js"

  const props = defineProps({ loading: Boolean })

  const router = useRouter()

  watch(() => props.loading, loading => {
    if (!loading) nextTick(analytics)
  }, { immediate: true })

  function onClick(e) {
    if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
    const link = e.target.closest('a[href^="/"]:not([target])')
    if (!link) return
    e.preventDefault()
    router.push(link.getAttribute("href"))
  }
</script>

<template>
  <div class="page" :class="{ loading }" @click="onClick">
    <div class="page-body"><slot></slot></div>
    <slot name="popup"></slot>
  </div>
</template>
