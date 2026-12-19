import type { Config } from './config.ts'
import { indexCommands } from './src/core/commands.ts'
import { phone, senderNumber } from './src/lib/identity.ts'
import { stellar } from './src/lib/stellar.ts'
import type { Client, Command, Content, Incoming } from './src/types/bot.ts'

export function createHandler(config: Config, commands: Command[]) {
  const index = indexCommands(commands)
  const prefixes = config.prefix.filter(Boolean).sort((a, b) => b.length - a.length)
  const owners = new Set([config.owner, ...config.owners].map(phone).filter(Boolean))
  const { icon, separator, footer } = config.theme
  const recent = new Set<string>()
  let active = 0

  function format(title: string, lines: string[]) {
    return [icon + ' *' + config.name + '*  ' + separator + '  ' + title,
      '', ...lines, '', separator + ' ' + footer].join('\n')
  }

  return async function handle(client: Client, msg: Incoming) {
    const { remoteJid: jid, fromMe, id } = msg.key
    if (!id || fromMe || !jid || !/@(s\.whatsapp\.net|g\.us|lid)$/.test(jid)) return
    const body = msg.message
    const text = body?.conversation ?? body?.extendedTextMessage?.text ??
      body?.imageMessage?.caption ?? body?.videoMessage?.caption
    if (!text || text.length > 4096) return
    const prefix = prefixes.find(p => text.startsWith(p))
    if (!prefix) return
    const [name, ...args] = text.slice(prefix.length).trim().split(/\s+/)
    const command = name && index.get(name.toLowerCase())
    if (!command) return

    const key = jid + ':' + (msg.key.participant ?? '') + ':' + id
    if (recent.has(key) || active >= config.limits.concurrency) return
    recent.add(key)
    if (recent.size > config.limits.recentIds) recent.delete(recent.values().next().value!)
    active++
    const send = (body: Content) => client.sendMessage(jid, body, { quoted: msg })
    const reply = (text: string) => send({ text })
    try {
      if (!config.public || command.ownerOnly) {
        const number = await senderNumber(client, msg.key)
        if (!number || !owners.has(number)) {
          if (config.public) await reply(config.messages.owner)
          return
        }
      }
      if (config.connection.autoRead) void client.readMessages([msg.key]).catch(() => {})
      await command.run({ config, args, prefix, commands, send, reply, format, stellar })
    } catch {
      console.error('Falló el comando', command.name)
      await reply(config.messages.error).catch(() => {})
    } finally {
      active--
    }
  }
}
