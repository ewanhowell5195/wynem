<script setup>
  import { ref, onMounted } from "vue"
  import FeatureSection from "./FeatureSection.vue"
  import { silentReplace } from "../router.js"
  import { isInView, scrollToView } from "../lib/view.js"

  const props = defineProps({
    tabs: Array,
    feature: String,
    view: Array,
    path: Array,
    depth: Number
  })

  const tabList = ref()
  const active = ref(Math.max(0, props.tabs.findIndex((tab, i) => isInView(props.path.concat(i), props.view))))

  function selectTab(i) {
    active.value = i
    silentReplace(`${location.pathname}?view=${props.path.concat(i).join()}`)
  }

  onMounted(() => scrollToView(tabList.value.children, props.path, props.view))
</script>

<template>
  <div class="tab-container" :class="{ light: depth === 1 }">
    <div class="tabs" ref="tabList">
      <div v-for="(tab, i) of tabs" class="section-tab tab" :class="{ active: i === active }" @click="selectTab(i)">{{ tab.name }}</div>
    </div>
    <div class="tab-sections sections">
      <div v-for="(tab, i) of tabs" class="tab-section" :class="{ selected: i === active }">
        <FeatureSection :blocks="tab.content" :feature="feature" :view="view" :path="path.concat(i)" :depth="depth + 1" />
      </div>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  @import "../styles/tabs.styl"

  .sections
    border-radius: 10px
    background-color: var(--color-grey-light)
    box-shadow: var(--box-shadow)
    padding: 20px
    flex: 1
    z-index: 1
    position: relative

  .tab-section
    display: none

    &.selected
      display: flex

  .tab-container.light
    .tab
      background: linear-gradient(to top, var(--color-grey-dark), var(--color-grey), var(--color-grey))
      border-bottom: 10px solid var(--color-grey)

    .active
      background: #323235
      border-bottom: 10px solid #323235

    .tab-sections
      background-color: #323235
</style>
