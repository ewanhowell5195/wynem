<script setup>
  defineProps({ title: String, commands: Array })
</script>

<template>
  <div class="command-list dc">
    <h4>{{ title }}</h4>
    <div v-for="command in commands" :key="command.name" class="command" :class="{ active: command.active }">
      <img src="/assets/images/logo/logo.webp" alt="">
      <div class="info">
        <div class="usage">
          <span class="name">/{{ command.name }}</span>
          <span v-if="command.optional" class="optional">+{{ command.optional }} optional</span>
        </div>
        <div class="description">{{ command.description }}</div>
      </div>
      <span class="app">Wynem</span>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .command-list
    container-type: inline-size
    padding: 0 8px 8px
    border: 1px solid var(--dc-border)
    border-radius: 5px
    background-color: var(--dc-popout)
    box-shadow: 0 12px 24px rgba(0, 0, 0, .24)
    font-weight: 500
    user-select: none

  h4
    margin: 0
    padding: 12px 0
    color: var(--dc-text-soft)
    font-size: 14px
    font-weight: 500
    line-height: 19px

  .command
    display: flex
    align-items: center
    padding: 8px
    border-radius: 3px

    &.active
      background-color: var(--dc-secondary-hover)

    img
      flex: none
      width: 32px
      height: 32px
      margin-right: 16px
      border-radius: 50%

  .info
    flex: 1
    min-width: 0

  .name
    flex: none

  .usage
    display: flex
    align-items: center
    line-height: 20px
    white-space: nowrap

  .optional
    min-width: 0
    overflow: hidden
    text-overflow: ellipsis
    margin-left: 8px
    padding-left: 8px
    border-left: 1px solid var(--dc-border-strong)
    color: var(--dc-text-muted)
    font-size: 14px
    font-weight: 400
    line-height: 18px

  .description, .app
    color: var(--dc-text-soft)
    font-size: 12px
    font-weight: 400
    line-height: 16px

  .description
    margin-top: 4px
    overflow: hidden
    white-space: nowrap
    text-overflow: ellipsis

  .app
    flex: none
    margin-left: 16px

  @container (max-width: 350px)
    .app
      display: none
</style>
