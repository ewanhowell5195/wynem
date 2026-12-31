// has to match the pattern in the bot's functions/commands/fillBotName.js
export const fillBotName = text => text.replace(/{{bot}}(?! +- )/g, "Wynem")
