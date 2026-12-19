import { defineCommand } from '../types/bot.ts'

export default defineCommand({
  name: 'menu',
  aliases: ['menú', 'help'],
  description: 'Comandos',
  async run({ config, commands, prefix, format, send, reply }) {
    const lines = commands.map(cmd =>
      config.theme.bullet + ' ' + prefix + cmd.name + '  ·  ' + cmd.description)
    const caption = format('Menú', lines)
    if (!config.banner) return reply(caption)
    return send({ image: { url: config.banner }, caption }).catch(() => reply(caption))
  }
})
