<template>
  <span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
</template>

<style lang="stylus" scoped>
  .dots
    display: inline-flex
    flex: none
    gap: 4px

  i
    width: 7px
    height: 7px
    border-radius: 50%
    background-color: currentColor
    animation: dot 1s infinite

    &:nth-child(2)
      animation-delay: .15s

    &:nth-child(3)
      animation-delay: .3s

  @keyframes dot
    50%
      opacity: .3
      transform: translateY(-2px)

  @media (prefers-reduced-motion: reduce)
    i
      animation: none
</style>
