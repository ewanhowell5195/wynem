import { reactive } from "vue"

export const bot = reactive({ online: true, ping: null, servers: null, commands: null, commandsRun: null })

async function load() {
  try {
    const data = await fetch("https://api.wynem.com/info").then(response => response.json())
    bot.ping = Math.round(data.ping).toLocaleString("en")
    bot.servers = data.guilds.toLocaleString("en")
    bot.commands = data.commands.toLocaleString("en")
    bot.commandsRun = data.commandsProcessed.toLocaleString("en")
  } catch {
    bot.online = false
  }
}

if (!import.meta.env.SSR) load()
