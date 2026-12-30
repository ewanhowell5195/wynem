import CodeInput from "../../kit/CodeInput.vue"
import DateInput from "../../kit/DateInput.vue"
import NumberInput from "../../kit/NumberInput.vue"
import Select from "../../kit/Select.vue"
import Slider from "../../kit/Slider.vue"
import TextArea from "../../kit/TextArea.vue"
import TextInput from "../../kit/TextInput.vue"
import Toggle from "../../kit/Toggle.vue"
import ImageAreasInput from "../images/ImageAreasInput.vue"
import ButtonsInput from "../lists/ButtonsInput.vue"
import ItemsInput from "../lists/ItemsInput.vue"
import PicksInput from "../lists/PicksInput.vue"
import TextListInput from "../lists/TextListInput.vue"
import ColourInput from "./ColourInput.vue"
import CommandInput from "./CommandInput.vue"
import EmojiInput from "./EmojiInput.vue"
import ImageInput from "./ImageInput.vue"
import MinecraftAccountInput from "./MinecraftAccountInput.vue"
import WynemAvatarInput from "./WynemAvatarInput.vue"

const MANY = 10
const MAX_SLIDER_RANGE = 1000

const choices = field => (field.optional ? [{ value: "", label: "None" }] : []).concat(field.options, field.current ?? [])
const choose = (field, name, options) => ({ options, ariaLabel: name, searchable: options.length > MANY })
const chooser = { component: Select, props: (field, name) => Object.assign(choose(field, name, choices(field)), { placeholder: field.placeholder ?? `Choose a ${field.input}` }) }
const picker = { component: PicksInput, props: field => ({ field }) }
const nested = (field, name, errors) => ({ field, errors })

const slider = { component: Slider, props: (field, name) => ({ editable: true, min: field.min, max: field.max, suffix: field.unit, integer: field.integer, label: name }) }

// items and buttons are getters because those two components import this file themselves
const inputs = {
  text: { component: TextInput, props: (field, name) => ({ placeholder: field.placeholder, maxlength: field.maxLength, clearable: field.optional, inserts: field.placeholders, "aria-label": name }) },
  longText: { component: TextArea, props: (field, name) => ({ placeholder: field.placeholder, maxlength: field.maxLength, inserts: field.placeholders, "aria-label": name }) },
  code: { component: CodeInput, props: (field, name) => ({ placeholder: field.placeholder, maxlength: field.maxLength, "aria-label": name }) },
  date: { component: DateInput, props: (field, name) => ({ ariaLabel: name }) },
  colour: { component: ColourInput, props: (field, name) => ({ default: field.default, ariaLabel: name }) },
  suggested: { component: Select, props: (field, name) => ({ options: field.suggestions, custom: true, placeholder: field.placeholder, maxlength: field.maxLength, ariaLabel: name }) },
  number: { component: NumberInput, props: (field, name) => ({ min: field.min, max: field.max, unit: field.unit, integer: field.integer, "aria-label": name }) },
  minecraftAccount: { component: MinecraftAccountInput, props: (field, name) => ({ placeholder: field.placeholder, clearable: field.optional, "aria-label": name }) },
  select: { component: Select, props: (field, name) => Object.assign(choose(field, name, field.options), { default: field.default }) },
  command: { component: CommandInput, props: (field, name) => ({ placeholder: field.placeholder, ariaLabel: name }) },
  channel: chooser,
  channels: picker,
  emoji: { component: EmojiInput, props: (field, name) => ({ options: field.options, ariaLabel: name, clearable: field.optional }) },
  emojis: picker,
  role: chooser,
  roles: picker,
  toggle: { component: Toggle, props: (field, name) => ({ "aria-label": name }), inline: true },
  items: { get component() { return ItemsInput }, props: nested },
  textList: { component: TextListInput, props: (field, name, errors) => ({ field, errors, "aria-label": name }) },
  buttons: { get component() { return ButtonsInput }, props: nested },
  image: { component: ImageInput, props: (field, name) => ({ field, name }) },
  imageAreas: { component: ImageAreasInput, props: nested },
  wynemAvatar: { component: WynemAvatarInput, props: field => ({ default: field.default }), stacked: true }
}

const isSlider = field => field.input === "number" && field.max - field.min <= MAX_SLIDER_RANGE

export function findInput(field) {
  if (field.suggestions) return inputs.suggested
  return isSlider(field) ? slider : inputs[field.input]
}
