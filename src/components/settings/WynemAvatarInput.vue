<script setup>
  import { ref } from "vue"
  import WynemLogo from "../WynemLogo.vue"
  import Button from "../ui/Button.vue"
  import WynemAvatarModal from "./WynemAvatarModal.vue"

  defineProps({ default: String, invalid: Boolean })

  const avatar = defineModel()

  const editing = ref(false)

  function save(value) {
    avatar.value = value
    editing.value = false
  }
</script>

<template>
  <div class="avatar-input">
    <WynemLogo v-if="avatar.colours" class="avatar" :class="{ invalid }" :colours="avatar.colours" :image="avatar.image" />
    <img v-else class="avatar" :src="avatar" alt="Wynem's avatar in this server">
    <div class="buttons">
      <Button @click="editing = true">Change</Button>
      <Button v-if="avatar !== $props.default" secondary @click="avatar = $props.default">Use default</Button>
    </div>
    <WynemAvatarModal v-if="editing" :avatar="avatar.colours ? avatar : undefined" @save="save" @close="editing = false" />
  </div>
</template>

<style lang="stylus" scoped>
  .avatar-input
    display: flex
    align-items: center
    gap: 16px

  .avatar
    flex-shrink: 0
    width: 80px
    height: 80px
    border-radius: 50%

    &.invalid
      box-shadow: 0 0 0 2px var(--dc-required)

  .buttons
    display: flex
    flex-wrap: wrap
    gap: 8px

    .button
      box-shadow: none
</style>
