<script setup>
  import Link from "../components/Link.vue"
  import LegalPage from "../legal/LegalPage.vue"

  const sections = [
    { id: "wynem", name: "Wynem" },
    { id: "privacy", name: "Privacy policy" },
    { id: "license", name: "License" },
    { id: "content", name: "Content disclaimers" },
    { id: "property", name: "Intellectual property", title: "Intellectual and other property" },
    { id: "user-content", name: "User content", title: "Custom commands and user content" },
    { id: "links", name: "Third party sites", title: "Links to third party sites and other site interactions" },
    { id: "conduct", name: "Prohibited conduct", title: "Other prohibited conduct" },
    { id: "indemnity", name: "Indemnity" },
    { id: "warranties", name: "Disclaimer of warranties" },
    { id: "liability", name: "Limitation of liability" },
    { id: "location", name: "Geographic limitation" },
    { id: "miscellaneous", name: "Miscellaneous" }
  ]
</script>

<template>
  <LegalPage title="Terms of Service" updated="3 November 2026" :sections="sections">
    <p>By using the Discord bot Wynem, you agree that you have read and agree to these terms of service.</p>
    <p>The following Terms of Service ("TOS") govern your use of the Wynem Discord bot. The terms "we", "us", and "our" refer to the owner and moderators of Wynem. The terms "bot" and "Wynem" refer to the Discord bot itself.</p>
    <p>Wynem may also offer services or features that have their own terms of service or rules, and to the extent any portion of those special terms conflict with these TOS, those special terms will govern for that specific portion.</p>
    <p>Using Wynem is at-will and can be terminated at any time by either us or you for any reason. By using the bot, you agree to be bound by these TOS. If you do not agree to be bound, you are not authorized to use the bot. These TOS are a legal contract between you and the bot and govern your access and use of the bot.</p>
    <p>We may modify these TOS at any time. Any changes will be announced in the Wynem notices channel and on Bluesky, and the date at the top of these TOS will be updated. By using the bot after any modification of these TOS, you agree to be bound by such modification(s).</p>
    <p>You must also follow Discord's Terms of Service and Community Guidelines when using Wynem. Breaking them through Wynem is a breach of these TOS.</p>
    <template #wynem>
      <p>The purpose of Wynem is to provide a vast variety of utilities for your Discord server. The information supplied by Wynem is provided for entertainment, informational, and moderational purposes only. You agree that you will only use the bot, or data/information provided by it, for its intended purposes, and not for other commercial ventures without first seeking approval from us.</p>
    </template>
    <template #privacy>
      <p>Our Privacy Policy, which also governs your use of the bot, can be found <Link to="/privacy">here.</Link> Please review our Privacy Policy for information on how we collect, use and share information about our users.</p>
    </template>
    <template #license>
      <p>We hereby grant you a revocable and nonexclusive right and license to use the bot in a manner that is consistent with the terms in these TOS and the bot's intended purposes. We reserve the right to terminate this license for any or no reason and at any time without prior notice to you, including, but not limited to, breach of any term contained in these TOS.</p>
    </template>
    <template #content>
      <p>We do not warrant or guarantee the accuracy, completeness, timeliness, merchantability, or fitness for a particular purpose of the information and data distributed by the bot. In no event shall we be liable to you or anyone else for any decision made or action taken by you in reliance of any information or data found through the bot.</p>
    </template>
    <template #property>
      <p>Some content distributed by Wynem remains property of the 3rd parties where they are obtained. Other than the exceptions referenced in these TOS or noted elsewhere the content of the bot is property of us including, but not limited to, all marks, logos, names, text, data, documents, messages, pictures, images, video, audio, graphics, links, software, and its underlying code. Certain elements of the bot, including but not limited to, text, graphics, photos, images, video, audio, color selections, and layout, are copyright protected under British and international copyright laws and treaty provisions. Any Wynem content protected by intellectual property laws may not be copied, republished, posted, modified, edited, transmitted, distributed, used to create derivative works of, or reverse engineered without permission. No right, title, or interest in any bot content is transferred to you as a result of you accessing, downloading, or printing such content from the bot. Any use of Wynem's content must display the appropriate copyright, trademark, and other proprietary notices. You acknowledge that you have no right, title, or interest in or to the bot's content. Wynem's logo are marks of Wynem. There may be other content distributed by the bot not owned by us, and you should respect those property rights as well. All rights not expressly granted herein are reserved to Wynem.</p>
    </template>
    <template #user-content>
      <p>You keep ownership of the content you create through Wynem, such as personal and server custom commands, auto-responses, and custom code. You are responsible for that content, and it must follow these TOS and Discord's Terms of Service and Community Guidelines.</p>
      <p>Custom commands are public. By creating a personal or server custom command, you agree that anyone can view it, including its code, and copy it into their own server.</p>
    </template>
    <template #links>
      <p>Wynem may contain links to external sites not controlled by and/or affiliated with the bot. Wynem provides these links to you only as a convenience. We are not responsible for the content at the linked sites, including, without limitation, links displayed on such sites. You access any linked sites at your own risk. The display of the links is not meant to imply that Wynem guarantees, approves, recommends, or endorses the linked sites or any information, content and/or products/services available on those linked sites. The links are not meant to indicate any association with the bot. We are not responsible or liable for any linked site nor do we warrant that the linked sites or any goods, services, or information on the sites are current, accurate, or error-free. If you access the linked sites, you will be subject to the terms of use, privacy, and other policies applicable to those sites. You visit those sites at your own risk and should consult the sites' policies.</p>
    </template>
    <template #conduct>
      <p>In connection with your access and/or use of the Wynem's services, you agree not to:</p>
      <ul>
        <li>Violate any federal, state, or local laws or regulations.</li>
        <li>Specify anything that imposes an unreasonable or disproportionately large strain on the bot's network or computer infrastructure.</li>
        <li>Engage in any behavior that is designed to hack into or gain unauthorized access to protected areas of Wynem's computers, servers, or networks.</li>
        <li>Specify anything that could destroy, damage, or impair any portion of the bot or any computers, systems, hardware, or software used by the bot.</li>
        <li>Make unauthorized attempts to modify any information stored by the bot.</li>
        <li>Make attempts to defeat or circumvent security features, or to utilize the bot for any other purpose other than its intended purposes.</li>
        <li>Discuss, incite, or promote illegal activity.</li>
        <li>Specify any unsolicited or unauthorized advertising, promotional materials, spam emails, chain letters, pyramid schemes, or any other form of such solicitations.</li>
        <li>Use any automated technology such as a robot, spider, or scraper to access, scrape, or data mine the bot.</li>
        <li>Use the bot to send spam or unsolicited bulk messages.</li>
        <li>Provide false or misleading information when specifying any false or misleading information or content through the bot.</li>
      </ul>
      <p>The previous list of prohibitions is not exclusive. We reserve the right to terminate your access to the bot for any reason. We reserve the right to refuse, delete, or edit any user generated content without cause and without notice for any or no reason including, but not limited to, for any action that we determine to be inappropriate or disruptive to the bot or to any other user of the bot. We are under no duty to, and does not represent it will, monitor and/or remove any user generated content. By accepting these TOS, you waive and hold harmless us from any claims resulting from any action taken by us during or as a result of our investigation and/or from any actions taken as a consequence of investigations by either us or law enforcement related to your use of the bot.</p>
    </template>
    <template #indemnity>
      <p>You agree to indemnify, defend and hold harmless us, including our officers, directors, employees, affiliates, agents, licensors, representatives, attorneys, and business partners ("Indemnified Parties"), from and against any and all claims, demands, losses, costs, damages, liabilities, judgments, awards, and expenses (including attorneys' fees, costs of defense, and direct, indirect, punitive, special, individual, consequential, or exemplary damages). We or any of the Indemnified Parties suffer in relation to, arising from, or for the purpose of avoiding, any claim or demand from a third party that relates to your use of the bot and/or any bot's goods or services, your breach of these TOS, the use of the bot by any person using your password, or any violation of an applicable law or regulation by you. Your indemnification obligation shall survive the termination of these TOS.</p>
    </template>
    <template #warranties>
      <p>YOUR USE OF THE BOT IS AT YOUR OWN RISK.</p>
      <p>WE MAKE NO EXPRESS OR IMPLIED WARRANTIES, REPRESENTATIONS OR ENDORSEMENTS WHATSOEVER WITH RESPECT TO THE BOT OR ANY GOODS OR SERVICES OFFERED THROUGH THE BOT. WE EXPRESSLY DISCLAIM ALL WARRANTIES OF ANY KIND, (EXPRESS, IMPLIED, STATUTORY, OR OTHERWISE), INCLUDING, BUT NOT LIMITED TO, IMPLIED WARRANTIES OF MERCHANTABILITY, SECURITY, COMPLETENESS, TIMELINESS, APPROPRIATENESS, ACCURACY, FITNESS FOR A PARTICULAR PURPOSE, FREEDOM FROM COMPUTER VIRUSES, TITLE, AND NON-INFRINGEMENT. THE DISCLAIMER OF WARRANTIES APPLIES TO THE BOT, ITS CONTENT, AND ANY GOODS OR SERVICES OFFERED THROUGH THE BOT. WE DO NOT WARRANT THAT THE BOT FUNCTIONS OR BOT CONTENT WILL BE UNINTERRUPTED, TIMELY, OR SECURE. WE DO NOT WARRANT THE ACCURACY OR COMPLETENESS OF THE BOT. WE DO NOT WARRANT THAT THE BOT AND/OR CONTENT WILL BE ERROR-FREE, THAT ANY ERRORS OF THE BOT WILL BE CORRECTED, OR THAT THE BOT/SERVERS ARE FREE OF VIRUSES OR OTHER HARMFUL COMPONENTS.</p>
      <p>THE BOT AND RELATED CONTENT, INCLUDING ANY GOODS, SERVICES OR INFORMATION PROVIDED THROUGH THE BOT, ARE PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED. YOU ASSUME THE ENTIRE COST OF ALL NECESSARY REPAIRS IN THE EVENT YOU EXPERIENCE ANY LOSS OR DAMAGE ARISING FROM THE USE OF THE BOT OR ANY SITE GOODS OR SERVICES. WE MAKE NO WARRANTIES THAT YOUR USE OF THE BOT WILL NOT INFRINGE THE RIGHTS OF OTHERS AND ASSUME NO LIABILITY FOR SUCH INFRINGEMENT.</p>
    </template>
    <template #liability>
      <p>IN NO EVENT WILL WE OR OUR OFFICERS, DIRECTORS, EMPLOYEES, AFFILIATES, AGENTS, LICENSORS, REPRESENTATIVES, ATTORNEYS, AND BUSINESS PARTNERS BE LIABLE FOR ANY DAMAGES WHATSOEVER, INCLUDING, BUT NOT LIMITED TO, ANY DIRECT, INDIRECT, INCIDENTAL, CONSEQUENTIAL, SPECIAL, EXEMPLARY, PUNITIVE, ACTUAL, OR OTHER INDIRECT DAMAGES, INCLUDING LOSS OF REVENUE OR INCOME, LOST DATA, LOSS OF GOODWILL, PAIN AND SUFFERING, EMOTIONAL DISTRESS, OR SIMILAR DAMAGES, EVEN IF WYNEM HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES, ARISING OUT OF:</p>
      <ul>
        <li>THE USE OR INABILITY TO USE THE BOT OR ANY BOT’S GOODS OR SERVICES</li>
        <li>ANY CLAIM ATTRIBUTABLE TO ERRORS, OMISSIONS, OR INACCURACIES ON THE SITE</li>
        <li>ANY OTHER MATTER RELATING TO THE BOT OR ANY GOOD OR SERVICE OFFERED THROUGH THE BOT IF YOU ARE DISSATISFIED WITH THESE TOS, THE BOT, OR ANY GOOD OR SERVICE OFFERED THROUGH THE BOT, YOUR SOLE AND EXCLUSIVE REMEDY IS TO DISCONTINUE USING THE BOT. THE LIMITATION OF LIABILITY WILL APPLY TO THE GREATEST EXTENT ALLOWED UNDER THE LAW.</li>
      </ul>
    </template>
    <template #location>
      <p>We operate the bot from our headquarters in the United Kingdom, and the bot and TOS are intended only for users within the United Kingdom. If you use the bot outside the United Kingdom, you are responsible for following your applicable local laws and determining, among other things, whether your use of the bot violates any of those local laws. By using the bot, you agree and acknowledge that information about you, including personally identifiable information, may be transmitted to and stored in the United Kingdom.</p>
    </template>
    <template #miscellaneous>
      <p>You acknowledge that the opinions and recommendations contained in the bot's content are not necessarily those of us nor endorsed by us. Any reliance on any opinions or recommendations offered on the site is done at your risk. We do not guarantee or promise that any opinions and/or recommendations of the bot are accurate or will be helpful to any issue you may have. You agree that we are not liable to you or anyone else for any harm that might arise as a result of using and/or implementing in any manner any of the opinions or recommendations found on the bot.</p>
      <p>Any and all disputes relating to these TOS, the bot, and/or any goods or services offered through the bot, are governed by, and will be interpreted in accordance with, the laws of the United Kingdom, without regard to any conflict of laws provisions. You hereby irrevocably and unconditionally consent to submit to the exclusive jurisdiction of the courts of the United Kingdom for any litigation arising out of or relating to the use of the bot, waive any objection to the venue of any such litigation in United Kingdom courts, and agree not to plead or claim in any United Kingdom court that such litigation brought therein has been brought in an inconvenient forum. If any part of these TOS is determined by a court of competent jurisdiction to be invalid or unenforceable, it will not impact any other provision of these TOS, all of which will remain in full force and effect.</p>
      <p>These TOS constitute the entire agreement of the parties with respect to the bot and supersede all prior communications, promises and proposals, whether oral, written, or electronic, between you and us, with respect to the bot. If you violate any portion of these TOS, we reserve the right, without an obligation to do so, to deny you access to the bot and/or remove any user generated content you may have specified on the bot. The bot's failure to enforce any portion of these TOS is not a waiver of such portion.</p>
      <p>The proprietary rights, disclaimer of warranties, representations made by you, indemnities, and limitations of liability shall survive the termination of these TOS. We reserve the right, without notice and reason, to take down or terminate the bot or otherwise revoke any and all access granted to you related to the bot. You agree that we are not liable to you or any other third party for this action.</p>
      <p>We do not assume any liability or responsibility for your use of the bot including, but not limited to, any change your computer or related systems may sustain as a result of using the bot. You are free to text link to this site so long as there is nothing deceptive or infringing about the link. We may revoke this linking permission at any time and for any reason. Certain software elements of the bot and related bot services may be subject to United Kingdom export laws and controls. As such, no software may be downloaded or exported to any country or foreign citizen that is under United Kingdom embargo or that would otherwise violate United Kingdom law or regulations.</p>
    </template>
  </LegalPage>
</template>
