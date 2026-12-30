import { ref } from "vue"
import { requestData } from "./account.js"

const requests = {}

function loadChoices(name) {
  requests[name] ??= requestData(`/settings/${name}`).then(body => body?.[name] ?? []).catch(err => {
    delete requests[name]
    throw err
  })
  return requests[name]
}

export function useChoices(name) {
  const choices = ref([])
  const empty = ref(`Loading ${name}…`)

  loadChoices(name).then(loaded => {
    choices.value = loaded
    empty.value = undefined
  }).catch(err => {
    console.error(err)
    empty.value = `The ${name} couldn't be loaded. Please try again later.`
  })

  return { choices, empty }
}

export const emojiKey = emoji => emoji.match(/:(\d+)>$/)?.[1] ?? emoji.replaceAll("\uFE0F", "")

export const customEmoji = emoji => emoji.match(/^<a?:(?<name>\w+):(?<id>\d+)>$/)?.groups

export const findOption = (field, value) => (field.options ?? []).concat(field.current ?? []).find(option => option.value === value)
