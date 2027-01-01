<script setup>
  import LegalPage from "../legal/LegalPage.vue"

  const sections = [
    { id: "statement", name: "Privacy statement" },
    { id: "information", name: "Information we collect", title: "The information we collect and how we collect it" },
    { id: "use", name: "How we use information" },
    { id: "opting-out", name: "Opting out" },
    { id: "removal", name: "Removal of data" },
    { id: "children", name: "Children's privacy" },
    { id: "third-parties", name: "Third-party websites" },
    { id: "rights", name: "Your rights" },
    { id: "contact", name: "Contact information" }
  ]
</script>

<template>
  <LegalPage title="Privacy Policy" updated="24 December 2026" :sections="sections">
    <p>By using the Discord bot Wynem, you agree that you have read and agree to this policy.</p>
    <p>This is our Privacy Policy, which will describe the types of data collected, how it is used, how to opt out of data collection, and how to remove your data.</p>
    <p>The terms "we", "us", and "our" refer to the owner and moderators of Wynem. The terms "bot" and "Wynem" refer to the Discord bot itself. The terms "you" and "your" refer to you, the user.</p>
    <p>We may update this Privacy Policy at any time. Any changes will be announced in the Wynem notices channel and on Bluesky, and the date at the top of this policy will be updated. Changes are effective from that date.</p>
    <template #statement>
      <p>We respect the privacy of your information. This policy describes the types of information that we may collect from you or that you may provide when you use Wynem, as well as describing our practices for collecting, using, maintaining, protecting and disclosing that information.</p>
      <p>This policy applies to any data collected through these sources:</p>
      <ul>
        <li>Data provided directly by users</li>
        <li>Direct messages</li>
        <li>Servers the bot is added to</li>
        <li>Any commands ran</li>
      </ul>
    </template>
    <template #information>
      <h3 class="ui-subheading">Personally identifiable information</h3>
      <p>Wynem collects and stores the Minecraft account (its UUID) that you link to your Discord account to allow Minecraft account-related commands to use your Discord name instead of requiring your Minecraft username each time. This link also allows others to check the Minecraft account associated with your Discord account. This information is provided voluntarily, can be removed by you at any time, and is stored locally on the bot server. This will only be personally identifiable if your Minecraft username is personally identifiable.</p>
      <h3 class="ui-subheading">Reminders</h3>
      <p>When you set a reminder, its message, time, and the channel it was set in are stored in a local database on the bot server. Reminders are deleted once they finish, when you remove them, or when you leave the server they were set in.</p>
      <h3 class="ui-subheading">User settings</h3>
      <p>Your chosen text to speech language and your command usage statistics are stored in a local database on the bot server.</p>
      <p>If a user is banned from using Wynem for abuse, their user ID is stored in a local database on the bot server with a flag that blocks them from using the bot.</p>
      <h3 class="ui-subheading">Dashboard</h3>
      <p>When you sign in to the dashboard on Wynem's website, your user ID and an encrypted Discord access token are stored in a local database on the bot server, and a cookie is saved in your browser to keep you signed in, along with a copy of your display name and profile picture. Your sign-in is deleted when you sign out, and stops working after 7 days.</p>
      <p>The access token is only used to identify you and to see which servers you can manage. Your list of servers is never stored in the database.</p>
      <h3 class="ui-subheading">Custom commands</h3>
      <p>Personal and server custom commands, including their names, descriptions, aliases, and content, are stored in a local database on the bot server. Personal custom commands are kept until you remove them, and server custom commands are kept until they are removed or Wynem is removed from the server.</p>
      <p>Custom commands are not private: anyone can view any personal or server custom command, including its code, and copy it into their own server.</p>
      <h3 class="ui-subheading">Servers</h3>
      <p>Whenever Wynem joins and leaves a server, a log is stored within a private Discord channel which lists the details of the server, such as name, member count, date created, and number of channels. This data is only stored within Discord and is never stored locally.</p>
      <p>Whenever Wynem is installed or uninstalled as a user app, a log is stored noting the user installation. This data is only stored within Discord and is never stored locally.</p>
      <p>Server logs may be enabled in any server that Wynem is in. Server logs log your activity in a server. The data logged includes joining and leaving the server (including whether your account is new to Discord), nickname, role, and server avatar changes, voice channels joined, switched, and left, edited and deleted message content, ghost pings, the first reaction to a message, removed blocked reactions, bulk deleted messages, server invites created and deleted, and any moderation taken against you, such as warns, notes, timeouts, kicks, and bans. This data is only stored in the server where the specific activity occurred and is accessible only to those with appropriate permissions in the server.</p>
      <p>When a member is warned, timed out, or given a moderation note, a moderation record is saved in a local database on the bot server. This includes the member, the moderator, the time, the length of any timeout, and the reason. Moderation records are kept until a moderator removes them, or until Wynem is removed from the server.</p>
      <p>Server settings that admins configure, such as auto-responses, FAQs, rules, join messages, and log channels, are stored in a local database on the bot server. These are deleted when Wynem is removed from the server.</p>
      <p>Wynem reads message content to provide the features that server admins enable, such as message logs, auto-responses, message link quoting, the starboard, and text to speech channels. Message content is never stored in Wynem's database, and is never used to train AI or machine learning models.</p>
      <p>Wynem uses presence data, such as your online status and activity, only at the moment a feature needs it, for example to ping moderators who are online or to show your status in the user info command. Presence data is never stored.</p>
      <h3 class="ui-subheading">Backups</h3>
      <p>The local database on the bot server is backed up once a day to private storage hosted by Cloudflare, and each backup is automatically deleted within 30 days. The bot server and its backups are only accessible to the developer of Wynem.</p>
      <h3 class="ui-subheading">Direct messages</h3>
      <p>When you send a direct message to Wynem, this message is sent to a private Discord channel. This logs the full message content, including attachments, except for stickers and emojis that Wynem does not have access to. This data is only stored within Discord, and is never stored locally.</p>
      <h3 class="ui-subheading">Commands</h3>
      <p>Any command executed through Wynem is sent to a private Discord channel. This logs the full message content, including attachments. If a command causes an error, the error and the message that caused it are also sent to a private Discord channel. This data is only stored within Discord, and is never stored locally.</p>
      <p>A record of how many times you have executed each command is stored in a local database on the bot server.</p>
    </template>
    <template #use>
      <h3 class="ui-subheading">Bot installations</h3>
      <p>Bot installation and removal information is logged to keep track of the types of servers and user accounts where Wynem is being used, as well as the frequency with which Wynem is added or removed from servers or individual user accounts.</p>
      <h3 class="ui-subheading">Direct messages</h3>
      <p>Direct messages are logged so that it is possible to provide support through direct messages.</p>
      <h3 class="ui-subheading">Commands</h3>
      <p>Commands are logged to help track error messages and bot abuse. When an error occurs, the command logs can be used to see the activity that occurred around the error.</p>
      <p>Command usage statistics are recorded and stored so that users can see how much they use Wynem and which commands are their personal most popular. Only you can view your own command usage statistics.</p>
    </template>
    <template #opting-out>
      <p>How to opt out of having this data collected:</p>
      <h3 class="ui-subheading">Server owners/admins</h3>
      <p>To opt out of having any commands logged from your server, remove Wynem from your server.</p>
      <h3 class="ui-subheading">Server members</h3>
      <p>To opt out of having your commands logged from a server using Wynem, leave the server.</p>
      <h3 class="ui-subheading">Users</h3>
      <p>To opt out of having direct messages logged, do not direct message the bot.</p>
      <p>To opt out of logging for commands or activities conducted through a User App, uninstall Wynem from your account.</p>
    </template>
    <template #removal>
      <p>You can export the data Wynem stores about you, such as your settings and reminders, with the exportdata command. Server admins with the Manage Server permission can also use it to export the data Wynem stores about their server, including its settings and moderation records.</p>
      <p>Some commands exist for you to remove your own data, such as removing your linked Minecraft account, your text to speech language, your reminders, or your personal custom commands. These commands can be used to remove that data.</p>
      <h3 class="ui-subheading">Attachments</h3>
      <p>Any attachments logged are only ever logged using the original Discord URL. By deleting the message containing the attachment, you are deleting the content from Discord's servers, therefore the attachment URL will no longer be valid.</p>
      <h3 class="ui-subheading">Commands and direct messages</h3>
      <p>To remove any command, error, and direct message logs, please contact us through the contacts listed at the bottom of this policy, with the Message and User ID of the log you would like removed.</p>
      <h3 class="ui-subheading">Server logs and moderation records</h3>
      <p>We do not own any of the data logged about you through server logs and moderation records. This data is owned by the Server owners/admins. You will have to contact them to have your data removed.</p>
      <h3 class="ui-subheading">Data that cannot be removed</h3>
      <p>Some data cannot be removed on request:</p>
      <ul>
        <li>Bot ban records are kept for as long as the ban is in place, as they are needed to prevent the ban from being bypassed.</li>
        <li>Data removed from the local database may remain in backups for up to 30 days.</li>
        <li>Server logs and moderation records are owned by the server they were created in, and can only be removed by that server's owners or admins.</li>
      </ul>
    </template>
    <template #children>
      <p>Discord does not provide services to children under the age of 13, so this extends to the usage of Wynem. If you are a parent or guardian and you are aware that your child has provided us with personal data, please contact us so that we can remove it.</p>
    </template>
    <template #third-parties>
      <p>Wynem may contain links to third-party websites or services. These websites are operated independently of Wynem and have their own privacy policies and terms of service. We encourage you to review the privacy practices of any third-party website or service before sharing your personal information with them.</p>
      <p>Wynem never sells your information. Other than the backups described above, it only sends data to the following third-party services, and only when you or your server use the feature that needs them:</p>
      <ul>
        <li>Google Translate receives the text being translated when the translate command is used.</li>
        <li>Google Text-to-Speech receives the text being read out when text to speech is used, including messages sent in a server's text to speech channel.</li>
        <li>GitHub receives issue numbers when a server's issue tracker is used.</li>
      </ul>
      <p>Any data collected through these third-party websites is separate from Wynem and is not governed by this Privacy Policy. We are not responsible for the privacy practices, content, or data handling of these websites. If you interact with these third-party sites or services through links provided by Wynem, please be aware that any data you choose to share is subject to their policies, not ours.</p>
    </template>
    <template #rights>
      <p>The developer of Wynem is responsible for the data described in this policy, and can be contacted through the contacts listed below.</p>
      <p>Data is processed on the basis of legitimate interests: providing the features you and your server choose to use, providing support, preventing abuse of Wynem, and keeping the bot running reliably.</p>
      <p>You have the right to access, correct, export, and request the removal of your data, and to object to or restrict how it is processed, except where this policy states otherwise. To use these rights, use the commands described above or contact us through the contacts listed below.</p>
      <p>If you are unhappy with how your data is handled, you can complain to the Information Commissioner's Office (<a href="https://ico.org.uk/" target="_blank">ico.org.uk</a>).</p>
    </template>
    <template #contact>
      <p>If you have any questions about this Privacy Policy, you can contact us:</p>
      <ul>
        <li>On Discord: <a href="https://discord.wynem.com/" target="_blank">Ewan's Server</a></li>
        <li>By email: <a href="mailto:contact@wynem.com">contact@wynem.com</a></li>
      </ul>
    </template>
  </LegalPage>
</template>
