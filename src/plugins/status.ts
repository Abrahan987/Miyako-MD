import { defineCommand } from '../types/bot.ts'

export default defineCommand({
  name: 'status',
  aliases: ['estado'],
  description: 'Estado del bot',
  async run({ reply, format }) {
    const uptime = Math.floor(process.uptime())
    const ram = (process.memoryUsage.rss() / 1048576).toFixed(1)
    return reply(format('Estado', [
      'Activo  ·  ' + Math.floor(uptime / 60) + ' min ' + uptime % 60 + ' s',
      'RAM  ·  ' + ram + ' MiB'
    ]))
  }
})
