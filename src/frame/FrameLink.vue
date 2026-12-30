<script setup>
  import Link from "../components/Link.vue"
  import { inviteBot } from "../lib/visits.js"

  defineProps({ link: Object })
</script>

<template>
  <Link v-if="link.to" :to="link.to"><slot></slot></Link>
  <a v-else-if="link.href" :href="link.href" :target="link.outside ? '_blank' : null" @click="link.invite && inviteBot($event)"><slot></slot></a>
  <button v-else type="button"><slot></slot></button>
</template>
