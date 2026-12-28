<script setup>
  import MemberAvatar from "./MemberAvatar.vue"
  import Icon from "../Icon.js"
  import Link from "../Link.vue"

  defineProps({ member: Object, to: String, summary: String, date: String })
</script>

<template>
  <Link class="member" :to="to">
    <MemberAvatar :member="member" />
    <span class="about">
      <span class="names">
        <span class="name">{{ member.name }}</span>
        <span v-if="member.username" class="username">@{{ member.username }}</span>
      </span>
      <span class="summary">{{ member.inServer ? summary : `${summary}, not in this server` }}</span>
    </span>
    <span v-if="date" class="date">{{ date }}</span>
    <Icon class="arrow" name="arrow_right" />
  </Link>
</template>

<style lang="stylus" scoped>
  .member
    display: flex
    align-items: center
    gap: 16px
    padding: 12px 20px
    color: var(--color-text-white)
    text-decoration: none
    user-select: none
    transition: background-color .15s

    & + .member
      border-top: 1px solid var(--color-grey-lighter)

    &:hover
      background-color: var(--color-grey-lighter)

      .arrow
        fill: var(--color-text-white)

  .about
    flex: 1
    min-width: 0
    display: flex
    flex-direction: column
    gap: 2px

  .names
    display: flex
    align-items: baseline
    gap: 10px

  .name, .username, .summary
    white-space: nowrap
    overflow: hidden
    text-overflow: ellipsis

  .name
    font-size: 1.1rem
    font-weight: 700

  .username
    flex: 1
    min-width: 40px
    font-size: .85rem
    color: var(--dc-text-faint)

  .summary, .date
    color: var(--dc-text-muted)

  .date
    flex-shrink: 0

  .arrow
    flex-shrink: 0
    width: 20px
    height: 20px
    fill: var(--dc-text-faint)

  @container dashboard (max-width: 560px)
    .date
      display: none
</style>
