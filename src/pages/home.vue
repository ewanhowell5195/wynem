<script setup>
  import Hero from "./home/Hero.vue"
  import Categories from "./home/sections/Categories.vue"
  import Stats from "./home/sections/Stats.vue"
  import Chat from "./home/sections/Chat.vue"
  import Styles from "./home/sections/Styles.vue"
  import Images from "./home/sections/Images.vue"
  import Custom from "./home/sections/Custom.vue"
  import Dashboard from "./home/sections/Dashboard.vue"
  import Features from "./home/sections/Features.vue"
  import Invite from "./home/sections/Invite.vue"
  import "./home/sections.styl"
</script>

<template>
  <div class="home">
    <Hero />
    <Categories />
    <Stats class="ui-navy" />
    <Chat />
    <Styles />
    <Images class="ui-grey" />
    <Custom />
    <Dashboard class="ui-navy" />
    <Features />
    <Invite />
  </div>
</template>
