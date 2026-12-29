<template>
  <div class="buttons"><slot /></div>
</template>

<style lang="stylus" scoped>
  .buttons
    display: flex
    flex-wrap: wrap
    justify-content: flex-end
    gap: 12px
    margin-top: 24px

    :deep(.button)
      min-width: 100px
      box-shadow: none

    :deep(.left)
      margin-right: auto
</style>
