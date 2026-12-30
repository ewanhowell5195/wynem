<script setup>
  import { ref, reactive, onMounted, onBeforeUnmount } from "vue"
  import KitShell from "./Shell.vue"
  import ThemeSample from "./ThemeSample.vue"
  import Button from "../../kit/Button.vue"
  import IconButton from "../../kit/IconButton.vue"
  import Spinner from "../../kit/Spinner.vue"
  import TextInput from "../../kit/TextInput.vue"
  import TextArea from "../../kit/TextArea.vue"
  import Select from "../../kit/Select.vue"
  import ColourPicker from "../../kit/ColourPicker.vue"
  import Toggle from "../../kit/Toggle.vue"
  import Checkbox from "../../kit/Checkbox.vue"
  import Radio from "../../kit/Radio.vue"
  import ChoiceBar from "../../kit/ChoiceBar.vue"
  import Chip from "../../kit/Chip.vue"
  import Slider from "../../kit/Slider.vue"
  import Tabs from "../../kit/Tabs.vue"
  import Panel from "../../kit/Panel.vue"
  import SettingRow from "../../kit/SettingRow.vue"
  import Notice from "../../kit/Notice.vue"
  import Modal from "../../kit/Modal.vue"
  import SaveBar from "../../kit/SaveBar.vue"

  const sections = ["Colours", "Themes", "Typography", "Sizes", "Buttons", "Inputs", "Choices", "Panels", "Messages", "Overlays"]

  const colours = [
    {
      name: "Greys",
      note: "Each surface sits on one of the first three. Fields and grey buttons are picked from the steps above it.",
      swatches: [["grey-1", "Page"], ["grey-2", "Panel"], ["grey-3", "Raised"], ["grey-4"], ["grey-5"], ["grey-6"], ["grey-7"]]
    },
    { name: "Text", swatches: [["text", "Main"], ["text-soft", "Labels"], ["text-muted", "Descriptions"], ["text-faint", "Placeholders"]] },
    { name: "Blue", swatches: [["blue", "Main"], ["blue-hover", "Hover"], ["blue-active", "Pressed"], ["blue-text", "Text"], ["blue-tint", "Tint"]] },
    { name: "Status", swatches: [["red", "Danger"], ["red-text", "Danger text"], ["amber", "Warning"], ["green", "Success"]] }
  ]

  const type = [
    ["display", "Display", "A bot that does everything"],
    ["headline", "Headline", "Add Wynem to your server"],
    ["title", "Title", "Moderation"],
    ["heading", "Heading", "Blocked emojis"],
    ["subheading", "Subheading", "Delete all records?"],
    ["large", "Large", "Wynem is a multipurpose Discord bot, covering moderation, image editing, Minecraft, games, and a lot more!"],
    ["body", "Body", "Choose how Wynem moderates this server."],
    ["strong", "Strong", "Warn in direct messages"],
    ["small", "Small", "Send the member a message when they are warned."],
    ["caption", "Caption", "Log channel"],
    ["code", "Code", "w!help"]
  ]

  const spaces = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
  const radii = [["radius-small", "Small"], ["radius", "Controls"], ["radius-panel", "Panels"]]
  const channels = ["mod-log", "general", "staff-chat", "announcements"]
  const roles = ["Muted", "Timed out", "Quarantine"]
  const levels = [["ui-level-1", "Page"], ["ui-level-2", "Panel"], ["ui-level-3", "Raised"]]

  const root = ref()
  const values = reactive({})
  const state = reactive({
    prefix: "w!",
    search: "poll",
    empty: "",
    timeout: "45 days",
    notes: "",
    colour: "6C80F6",
    accent: null,
    channel: "mod-log",
    role: null,
    level: "",
    blocked: true,
    warn: false,
    locked: true,
    remove: true,
    dm: false,
    audience: "everyone",
    action: "Warn",
    volume: 60,
    tab: "Settings",
    mute: "Muted",
    chips: [{ name: "Moderator", colour: "#E67E22" }, { name: "Helper", colour: "#2ECC71" }],
    saving: false,
    modal: false
  })

  function read() {
    const style = getComputedStyle(root.value)
    const names = colours.flatMap(group => group.swatches.map(swatch => swatch[0])).concat(radii.map(radius => radius[0]))
    for (const name of names) values[name] = style.getPropertyValue(`--ui-${name}`).trim()
    const probe = document.createElement("i")
    probe.style.cssText = "position: absolute; display: block; visibility: hidden"
    root.value.append(probe)
    for (const name of spaces.map(space => `space-${space}`).concat("section")) {
      probe.style.width = `var(--ui-${name})`
      values[name] = `${Math.round(parseFloat(getComputedStyle(probe).width))}px`
    }
    for (const [name] of type) {
      probe.className = `ui-${name}`
      const font = getComputedStyle(probe)
      const size = parseFloat(font.fontSize)
      values[name] = `${font.fontWeight} ${Math.round(size * 10) / 10}px/${Math.round(parseFloat(font.lineHeight) / size * 100) / 100}`
    }
    probe.remove()
  }

  function save() {
    state.saving = true
    setTimeout(() => state.saving = false, 1500)
  }

  function jump(section) {
    root.value.querySelector(`#kit-${section.toLowerCase()}`).scrollIntoView({ behavior: "smooth" })
  }

  onMounted(() => {
    read()
    addEventListener("resize", read)
  })

  onBeforeUnmount(() => removeEventListener("resize", read))
</script>

<template>
  <KitShell>
    <template #nav>
      <a v-for="section in sections" :key="section" :href="`#kit-${section.toLowerCase()}`" @click.prevent="jump(section)">{{ section }}</a>
    </template>

    <div ref="root">
      <main>
        <section id="kit-colours">
          <h2 class="ui-title">Colours</h2>
          <div v-for="group in colours" :key="group.name" class="group">
            <h3 class="ui-caption">{{ group.name }}</h3>
            <p v-if="group.note" class="ui-small">{{ group.note }}</p>
            <div class="swatches">
              <div v-for="[name, use] in group.swatches" :key="name" class="swatch">
                <i :style="{ backgroundColor: `var(--ui-${name})` }"></i>
                <strong>{{ use ?? name }}</strong>
                <code>--ui-{{ name }}</code>
                <code>{{ values[name] }}</code>
              </div>
            </div>
          </div>
          <div class="group">
            <h3 class="ui-caption">Surfaces</h3>
            <p class="ui-small">The same field and button on each surface. Both get lighter as the surface does.</p>
            <div class="levels">
              <div v-for="[level, name] in levels" :key="level" class="level" :class="level">
                <strong>{{ name }}</strong>
                <TextInput v-model="state.level" placeholder="Field" />
                <Button secondary>Button</Button>
              </div>
            </div>
          </div>
        </section>

        <section id="kit-themes">
          <h2 class="ui-title">Themes</h2>
          <p class="ui-small">Add a theme class to a whole section, or to any part inside one, to change its colours. Themes can sit inside each other in any order.</p>
          <ThemeSample theme="grey" title="Grey">
            <ThemeSample theme="navy" title="Navy inside grey" />
          </ThemeSample>
          <ThemeSample theme="navy" title="Navy">
            <ThemeSample theme="dark" title="Dark inside navy" />
          </ThemeSample>
        </section>

        <section id="kit-typography">
          <h2 class="ui-title">Typography</h2>
          <p class="ui-small">Inter for everything, IBM Plex Mono for code.</p>
          <div class="type">
            <div v-for="[name, label, sample] in type" :key="name">
              <span class="ui-caption">{{ label }}<code>{{ values[name] }}</code></span>
              <div><span :class="`ui-${name}`">{{ sample }}</span></div>
            </div>
          </div>
        </section>

        <section id="kit-sizes">
          <h2 class="ui-title">Sizes</h2>
          <div class="group">
            <h3 class="ui-caption">Spacing</h3>
            <p class="ui-small">Steps 8 and up shrink on narrower screens, and so do the display, headline, and title text sizes. The values shown are for this window.</p>
            <div class="spaces">
              <div v-for="space in spaces" :key="space">
                <span><i :style="{ width: `var(--ui-space-${space})` }"></i></span>
                <code>--ui-space-{{ space }}</code>
                <code>{{ values[`space-${space}`] }}</code>
              </div>
            </div>
          </div>
          <div class="group">
            <h3 class="ui-caption">Sections</h3>
            <p class="ui-small">Padding above and below each page section.</p>
            <div class="spaces">
              <div>
                <span><i :style="{ width: 'var(--ui-section)' }"></i></span>
                <code>--ui-section</code>
                <code>{{ values.section }}</code>
              </div>
            </div>
          </div>
          <div class="group">
            <h3 class="ui-caption">Corners</h3>
            <div class="swatches">
              <div v-for="[name, use] in radii" :key="name" class="swatch">
                <i class="corner" :style="{ borderRadius: `var(--ui-${name})` }"></i>
                <strong>{{ use }}</strong>
                <code>--ui-{{ name }}</code>
                <code>{{ values[name] }}</code>
              </div>
            </div>
          </div>
        </section>

        <section id="kit-buttons">
          <h2 class="ui-title">Buttons</h2>
          <div class="group">
            <h3 class="ui-caption">Kinds</h3>
            <div class="row">
              <Button>Save changes</Button>
              <Button secondary>Cancel</Button>
              <Button ghost>Learn more</Button>
              <Button danger>Delete</Button>
              <Button ghost danger>Reset</Button>
            </div>
          </div>
          <div class="group">
            <h3 class="ui-caption">Small</h3>
            <div class="row">
              <Button small>Save</Button>
              <Button small secondary>Cancel</Button>
              <Button small ghost>Learn more</Button>
              <Button small danger>Delete</Button>
              <Button small ghost danger>Reset</Button>
            </div>
          </div>
          <div class="group">
            <h3 class="ui-caption">With an icon</h3>
            <div class="row">
              <Button icon="add">Add command</Button>
              <Button secondary icon="download">Export</Button>
              <Button danger icon="bin">Delete all</Button>
            </div>
          </div>
          <div class="group">
            <h3 class="ui-caption">Disabled and loading</h3>
            <div class="row">
              <Button disabled>Disabled</Button>
              <Button secondary disabled>Disabled</Button>
              <Button loading>Save changes</Button>
              <Button :loading="state.saving" @click="save">Click to save</Button>
              <Spinner />
            </div>
          </div>
          <div class="group">
            <h3 class="ui-caption">Icon buttons</h3>
            <div class="row">
              <IconButton icon="add" label="Add" />
              <IconButton icon="copy" label="Copy" />
              <IconButton icon="bin" label="Delete" danger />
              <IconButton icon="settings" label="Settings" disabled />
              <IconButton icon="add" label="Add" small />
              <IconButton icon="bin" label="Delete" danger small />
            </div>
          </div>
        </section>

        <section id="kit-inputs">
          <h2 class="ui-title">Inputs</h2>
          <div class="grid">
            <TextInput v-model="state.prefix" label="Prefix">
              <template #help>Used for commands like <code class="ui-code">{{ state.prefix }}help</code>.</template>
            </TextInput>
            <TextInput v-model="state.search" label="Search" icon="search" placeholder="Search commands" />
            <TextInput v-model="state.empty" label="Nickname" placeholder="Wynem" help="Shown in this server only." />
            <TextInput v-model="state.timeout" label="Timeout length" error="The longest timeout Discord allows is 28 days." />
            <Select v-model="state.channel" label="Log channel" prefix="#" :options="channels" />
            <Select v-model="state.role" label="Mute role" prefix="@" placeholder="Choose a role" :options="roles" />
            <ColourPicker v-model="state.colour" label="Embed colour" default="6C80F6" help="Used on the messages that Wynem sends." />
            <ColourPicker v-model="state.accent" label="Role colour" />
            <TextInput v-model="state.empty" label="Disabled" placeholder="Not available" disabled />
            <Select v-model="state.channel" label="Disabled" prefix="#" :options="channels" disabled />
          </div>
          <TextArea v-model="state.notes" label="Welcome message" placeholder="Welcome to the server!" help="Sent when a member joins." />
        </section>

        <section id="kit-choices">
          <h2 class="ui-title">Choices</h2>
          <div class="group">
            <h3 class="ui-caption">Toggles</h3>
            <div class="row">
              <Toggle v-model="state.blocked" />
              <Toggle v-model="state.warn" />
              <Toggle v-model="state.locked" disabled />
            </div>
          </div>
          <div class="group">
            <h3 class="ui-caption">Checkboxes and radio buttons</h3>
            <div class="row wide">
              <Checkbox v-model="state.remove">Delete the message</Checkbox>
              <Checkbox v-model="state.dm">Send a DM</Checkbox>
              <Checkbox v-model="state.locked" disabled>Disabled</Checkbox>
            </div>
            <div class="row wide">
              <Radio v-model="state.audience" value="everyone">Everyone</Radio>
              <Radio v-model="state.audience" value="members">Members only</Radio>
              <Radio v-model="state.audience" value="staff" disabled>Disabled</Radio>
            </div>
          </div>
          <div class="group">
            <h3 class="ui-caption">Choice bar</h3>
            <ChoiceBar v-model="state.action" label="Action" :options="['Off', 'Warn', 'Timeout', 'Ban']" />
          </div>
          <div class="group">
            <h3 class="ui-caption">Tabs</h3>
            <Tabs v-model="state.tab" :tabs="['Settings', 'Records', 'AutoMod']" />
          </div>
          <div class="group">
            <h3 class="ui-caption">Chips</h3>
            <div class="row">
              <Chip v-for="chip in state.chips" :key="chip.name" :colour="chip.colour" removable @remove="state.chips.splice(state.chips.indexOf(chip), 1)">{{ chip.name }}</Chip>
              <Chip>Plain</Chip>
              <Chip add>Add role</Chip>
            </div>
          </div>
          <div class="group">
            <h3 class="ui-caption">Slider</h3>
            <Slider v-model="state.volume" label="Volume" suffix="%" class="narrow" />
          </div>
        </section>

        <section id="kit-panels">
          <h2 class="ui-title">Panels</h2>
          <p class="ui-small">A settings page built from the parts above.</p>
          <div class="example">
            <div>
              <h3 class="ui-title">Moderation</h3>
              <p class="ui-small">Choose how Wynem moderates this server.</p>
            </div>
            <Tabs v-model="state.tab" :tabs="['Settings', 'Records', 'AutoMod']" />
            <Panel>
              <SettingRow label="Blocked emojis" description="Stop members reacting with the emojis you pick.">
                <Toggle v-model="state.blocked" />
              </SettingRow>
              <SettingRow label="Warn in direct messages" description="Send the member a message when they are warned.">
                <Toggle v-model="state.warn" />
              </SettingRow>
              <SettingRow label="Mute role" description="Given to members when they are muted.">
                <Select v-model="state.mute" prefix="@" :options="roles" class="compact" />
              </SettingRow>
              <SettingRow label="Action" description="What happens when a blocked emoji is used.">
                <ChoiceBar v-model="state.action" label="Action" :options="['Off', 'Warn', 'Timeout', 'Ban']" />
              </SettingRow>
            </Panel>
            <Panel padded>
              <TextArea v-model="state.notes" label="Warning message" placeholder="You have been warned." />
            </Panel>
          </div>
        </section>

        <section id="kit-messages">
          <h2 class="ui-title">Messages</h2>
          <div class="stack">
            <Notice title="Wynem is missing a permission">Give Wynem the Manage Roles permission so it can mute members.</Notice>
            <Notice type="danger" title="Unable to save">Wynem could not be reached. Try again in a moment.</Notice>
            <Notice type="success" title="Saved">Your changes are live in this server.</Notice>
            <Notice type="info">Changes to slash commands can take a few minutes to show in Discord.</Notice>
          </div>
        </section>

        <section id="kit-overlays">
          <h2 class="ui-title">Overlays</h2>
          <div class="group">
            <h3 class="ui-caption">Modal</h3>
            <div class="row">
              <Button danger @click="state.modal = true">Delete all records</Button>
            </div>
          </div>
          <div class="group">
            <h3 class="ui-caption">Save bar</h3>
            <SaveBar class="full">
              <Button small ghost danger>Reset</Button>
              <Button small>Save</Button>
            </SaveBar>
          </div>
        </section>
      </main>

      <Modal v-model="state.modal" title="Delete all records?">
        This removes every record for this member. It cannot be undone.
        <template #actions>
          <Button secondary @click="state.modal = false">Cancel</Button>
          <Button danger @click="state.modal = false">Delete all</Button>
        </template>
      </Modal>
    </div>
  </KitShell>
</template>

<style lang="stylus" scoped>
  main
    display: flex
    flex-direction: column
    gap: var(--ui-space-9)
    max-width: 1000px
    margin: 0 auto
    padding: var(--ui-space-8) var(--ui-space-7) var(--ui-space-10)

  section
    display: flex
    flex-direction: column
    gap: var(--ui-space-5)
    min-width: 0
    scroll-margin-top: 76px

  h2, h3, p
    margin: 0

  h2 + p
    margin-top: calc(var(--ui-space-3) * -1)

  .group
    display: flex
    flex-direction: column
    align-items: flex-start
    gap: var(--ui-space-3)

    & > *
      max-width: 100%

  .row
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: var(--ui-space-3)

    &.wide
      gap: var(--ui-space-3) var(--ui-space-6)

  .grid
    display: grid
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr))
    gap: var(--ui-space-5)

  .stack
    display: flex
    flex-direction: column
    gap: var(--ui-space-3)

  .full
    align-self: stretch

  .narrow
    width: 360px

  .compact
    width: 170px

  code
    font: var(--ui-type-code)
    color: var(--ui-text-muted)

  .swatches
    display: grid
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr))
    gap: var(--ui-space-3)
    width: 100%

  .swatch
    display: flex
    flex-direction: column
    gap: 2px
    min-width: 0

    i
      height: 56px
      margin-bottom: var(--ui-space-2)
      border: 1px solid var(--ui-line-strong)
      border-radius: var(--ui-radius-panel)

    .corner
      width: 56px
      border: none
      background-color: var(--ui-grey-6)

  .levels
    display: grid
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))
    gap: var(--ui-space-3)
    width: 100%

  .level
    display: flex
    flex-direction: column
    align-items: flex-start
    gap: var(--ui-space-3)
    padding: var(--ui-space-5)
    border: 1px solid var(--ui-line-strong)
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-surface)

    & > :nth-child(2)
      width: 100%

  .type
    display: flex
    flex-direction: column

    & > div
      display: flex
      flex-wrap: wrap
      align-items: baseline
      gap: var(--ui-space-2) var(--ui-space-6)
      padding: var(--ui-space-4) 0
      border-top: 1px solid var(--ui-line)

    & > div > :first-child
      display: flex
      flex-direction: column
      gap: 2px
      flex: none
      width: 150px

    & > div > :last-child
      flex: 1 1 280px
      min-width: 0

  .spaces
    display: flex
    flex-direction: column
    gap: var(--ui-space-2)

    div
      display: flex
      align-items: center
      gap: var(--ui-space-3)

    span
      flex: none
      width: 160px

    i
      display: block
      height: 14px
      border-radius: 1px
      background-color: var(--ui-blue)

    code:first-of-type
      width: 120px

  .example
    display: flex
    flex-direction: column
    gap: var(--ui-space-4)
    max-width: 640px

    h3 + p
      margin-top: var(--ui-space-1)
</style>
