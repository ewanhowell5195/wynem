<script setup>
  import SidebarLayout from "../frame/SidebarLayout.vue"
  import DashboardNav from "./DashboardNav.vue"
  import ServerIcon from "./ServerIcon.vue"

  defineProps({ target: Object })
  defineOptions({ inheritAttrs: false })
</script>

<template>
  <SidebarLayout label="Dashboard menu">
    <template #nav><DashboardNav v-bind="$attrs" :target="target" /></template>
    <template #bar><ServerIcon :server="target" small /><span>{{ target.name }}</span></template>
    <slot></slot>
  </SidebarLayout>
</template>
