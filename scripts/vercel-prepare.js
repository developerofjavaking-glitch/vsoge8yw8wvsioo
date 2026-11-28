// Vercel build step. config.json is git-ignored, so generate it here from
// config.example.json + env vars. Fails the build if MAIN_ADMIN_ID is missing:
// the example file holds the ORIGINAL author's admin id, and shipping that
// would make them the admin of your bot.
const fs = require('fs')
const path = require('path')

const root = path.resolve(__dirname, '..')
const target = path.join(root, 'config.json')

if (fs.existsSync(target)) {
  console.log('config.json exists, keeping it')
  process.exit(0)
}

const adminId = Number(process.env.MAIN_ADMIN_ID)
if (!Number.isInteger(adminId) || adminId <= 0) {
  console.error('✗ Set MAIN_ADMIN_ID (your numeric Telegram user id) in Vercel env vars.')
  process.exit(1)
}

const config = JSON.parse(fs.readFileSync(path.join(root, 'config.example.json'), 'utf8'))
config.mainAdminId = adminId
// Without LOG_CHAT_ID, error reports go to the bot admin's private chat.
config.logChatId = Number(process.env.LOG_CHAT_ID) || adminId
delete config.ruNewsChannel
if (process.env.CATALOG_URL) config.catalogUrl = process.env.CATALOG_URL

fs.writeFileSync(target, JSON.stringify(config, null, 2))
console.log('config.json generated (admin', adminId + ')')
