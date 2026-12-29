<script setup>
  import { ref } from "vue"
  import Page from "../components/Page.vue"
  import Link from "../components/Link.vue"
  import Icon from "../components/Icon.js"
  import DiscordEmbed from "../components/discord/DiscordEmbed.vue"
  import { site } from "../lib/site.js"
  import { inviteBot } from "../lib/utils.js"

  site.selected = "/"

  const about = ref()

  const image = {
    reply: {
      name: "Ewan",
      colour: "#D14949",
      image: "/assets/images/logo/ewan.webp",
      message: "e!snap <@pynk>"
    },
    image: "/assets/images/home/snapped.webp",
    footer: ["snapped.png - 420x517 - 430.2 KB"]
  }

  const utility = {
    title: "What is the best Half-Life game?",
    description: "In your opinion, what is the best Half-Life game?",
    fields: [
      ["Options", "<:a:> - Half-Life\n\n<:b:> - Half-Life 2\n\n<:c:> - Hunt Down the Freeman"],
      ["End date", "<t:26 July 2020 23:55>"]
    ],
    footer: ["You can vote 1 time\n\n\n\nPoll created by ewanhowell5195#5195"],
    buttons: [
      {
        label: "Vote",
        style: "green",
        emoji: "checkbox"
      },
      {
        label: "Manage",
        emoji: "wrench"
      }
    ]
  }

  const moderation = {
    reply: {
      name: "Ewan",
      colour: "#D14949",
      image: "/assets/images/logo/ewan.webp",
      message: "e!records <@CCCode>"
    },
    author: ["Member records", "/assets/images/icons/logs.webp"],
    description: "**Records for** <@CCCode>\n\n**Total records:** 3\n**Total notes:** 1\n**Total warnings:** 1\n**Total timeouts:** 1\n\n<:warn:> **Warning\nGiven by** <@Ewan> **on <t:3 January 2023>\nReason:**\n> Breaking rule 17\nRecord ID: `1056`\n\n<:note:> **Note\nGiven by** <@Ewan> **on <t:3 January 2023>\nReason:**\n> Doesn't like Hunt Down the Freeman\nRecord ID: `1055`\n\n<:mute:> **Timeout\nGiven by** <@Ewan> **on <t:3 January 2023> for `10m`\nReason:**\n> Preferring Half-Life 2 over Hunt Down the Freeman\nRecord ID: `1054`",
    thumbnail: "/assets/images/avatars/cccode.webp",
    footer: ["User ID: 144918157377798144"],
    buttons: [{
      style: "red",
      emoji: "bin"
    }]
  }

  const minecraft = {
    reply: {
      name: "Ewan",
      colour: "#D14949",
      image: "/assets/images/logo/ewan.webp",
      message: "e!texture steve 1.20.4"
    },
    title: "steve.png",
    fields: [
      ["Version", "`1.20.4`"],
      ["Resolution", "`64x64`", true],
      ["File location", "`/assets/minecraft/textures/entity/player/wide/steve.png`"]
    ],
    image: "/assets/images/home/steve_large.webp",
    thumbnail: "/assets/images/home/steve.webp"
  }
</script>

<template>
  <Page>
    <div id="front">
      <Icon name="wynem" />
      <h1>A bot that does <span></span> everything</h1>
      <p>Wynem is a multipurpose Discord bot that has a vast array of features for all sorts of purposes. From Moderation, to Fun, to Image Editing!</p>
      <div class="button-bar">
        <a class="button" href="https://invite.wynem.com/" target="_blank" @click="inviteBot"><span>Invite</span></a>
        <div class="button secondary" id="about-button" @click="about.scrollIntoView({ behavior: 'smooth' })"><span>Learn more</span></div>
      </div>
    </div>
    <div class="container">
      <div id="about" ref="about"></div>
      <div class="content-box">
        <div class="showcase" id="image"><DiscordEmbed :data="image" outline /></div>
        <div class="content-box-text">
          <h1>Advanced Image Commands</h1>
          <p>Wynem has advanced image commands that allow you to manipulate images in a variety of ways. You can resize images, add text, merge multiple images, and much more!</p>
          <p>Images can be grabbed from a large variety of sources, such as previous messages, user avatars, user banners, YouTube thumbnails, Minecraft textures, and many others!</p>
          <Link class="button" to="/commands/prefix/images"><span>View image commands</span></Link>
        </div>
      </div>
      <div class="content-box">
        <div class="content-box-text">
          <h1>Useful Utilities</h1>
          <p>Wynem includes lots of useful utilities, such as:</p>
          <ul>
            <li>Polls, which allow users to vote on a topic</li>
            <li>Reminders, to remind you of things that you need to do</li>
            <li>An Embed Builder, to create your own embeds with</li>
            <li>A Colour Previewer, to view a colour, and get it in other formats</li>
          </ul>
          <Link class="button" to="/commands/prefix/images"><span>View utilities</span></Link>
        </div>
        <div class="showcase" id="utility"><DiscordEmbed :data="utility" outline /></div>
      </div>
      <div class="content-box">
        <div class="showcase" id="moderation"><DiscordEmbed :data="moderation" outline /></div>
        <div class="content-box-text">
          <h1>Moderation Tools</h1>
          <p>You can find all your standard tools for moderating your server:</p>
          <ul>
            <li>Muting (using Discord's timeout system)</li>
            <li>Warning</li>
            <li>Kicking</li>
            <li>Banning</li>
          </ul>
          <p>Notes can be added to users by any of the moderators, allowing you to remember things about users later on, especially if they change their username or avatar.</p>
          <p>Wynem can purge messages from a channel, targeting all users, or just a specific user.</p>
          <Link class="button" to="/commands/prefix/moderation"><span>View moderation commands</span></Link>
        </div>
      </div>
      <div class="content-box">
        <div class="content-box-text">
          <h1>Minecraft</h1>
          <p>Wynem contains lots of Minecraft related commands. These include the ability to view player skins and capes, a command to get any texture from the game, lots of tools to help create resource packs, a command to render Minecraft models in 3D, and more! </p>
          <Link class="button" to="/commands/prefix/minecraft"><span>View Minecraft commands</span></Link>
        </div>
        <div class="showcase" id="minecraft"><DiscordEmbed :data="minecraft" outline /></div>
      </div>
      <div class="button-bar">
        <a class="button" href="https://invite.wynem.com/" target="_blank" @click="inviteBot"><span>Invite now!</span></a>
        <Link class="button secondary" to="/features"><span>View more features</span></Link>
      </div>
    </div>
  </Page>
</template>

<style lang="stylus" scoped>
  @import "../styles/buttons.styl"

  :deep(.page-body)
    background: linear-gradient(0deg, var(--color-grey-dark), var(--color-grey))

  .container
    max-width: var(--content-width)
    margin: 0 auto
    padding: 20px 20px 80px
    display: flex
    flex-direction: column
    align-items: center

  #front
    display: flex
    justify-content: center
    align-items: center
    min-height: calc(100vh - var(--header-height))
    flex-direction: column
    text-align: center
    position: relative

    & > *
      padding: 0 20px

    &::before
      content: ""
      position: absolute
      top: 0
      left: 0
      right: 0
      bottom: 0
      background-image: url("/assets/images/logo/wynem.svg")
      background-size: 64px
      opacity: 0.1
      background-repeat: space
      -webkit-mask-image: linear-gradient(to right, black, #0002 15%, transparent 30%, transparent 70%, #0002 85%, black)

    svg, h1, p
      filter: drop-shadow(0 10px 5px #0008)

    svg
      width: @css{ min(300px, 60vw) }
      height: @css{ min(300px, 60vw) }
      margin-bottom: -30px

    h1
      font-size: 3rem
      margin-bottom: 2px
      white-space: pre

      span
        position: relative
        opacity: 0.5

        &::before
          content: "(almost)"
          position: absolute
          font-size: 1.25rem
          vertical-align: middle
          transform: translate(calc(-50% - 2px), -25px) rotateZ(-5deg)

        &::after
          content: "\29fc"
          position: absolute
          font-size: 2.5rem
          font-family: initial
          transform: translate(-50%, -15px) scaleX(1) rotateZ(-95deg)

    p
      max-width: 640px
      letter-spacing: 1px
      opacity: .5

    .button
      min-width: 128px
      border-radius: 7.5px

  .button-bar
    display: flex
    gap: 20px
    margin: 20px 0
    z-index: 1

  #about
    padding-top: calc(var(--header-height) + 20px)
    margin-top: calc(-20px - var(--header-height))

  .content-box
    margin-bottom: 100px
    display: flex
    gap: 40px
    align-items: flex-start
    max-width: calc(100vw - 80px)

    > img
      width: 384px
      max-width: calc(100vw - 80px)

  .content-box-text
    max-width: 512px
    text-shadow: 0 2px 1px #0008

    h1
      text-shadow: 0 5px 3px #0008
      padding-bottom: 20px

    p
      font-size: 1.25rem
      line-height: 1.75rem

    li
      margin-bottom: 10px

    .button
      margin-top: 20px

  @media only screen and (max-width: 768px)
    #front
      h1
        transform: scale(0.9)

    .content-box
      flex-direction: column
      align-items: center
      position: relative
      gap: 20px
      margin: 80px 0 40px

      &:nth-child(5)
        margin-bottom: 100px

    .content-box-text
      display: flex
      flex-direction: column
      align-items: center
      order: 1

      p, h1
        text-align: center

      h1
        position: absolute
        top: 0
        transform: translateY(calc(-100% - 20px))

  @media only screen and (max-width: 700px)
    #front h1
      transform: scale(0.8)

  @media only screen and (max-width: 600px)
    #front h1
      transform: scale(0.7)

  @media only screen and (max-width: 500px)
    #front h1
      transform: scale(0.6)

    .button-bar
      flex-direction: column

  @media only screen and (max-width: 450px)
    #front h1
      transform: scale(0.5)
</style>
