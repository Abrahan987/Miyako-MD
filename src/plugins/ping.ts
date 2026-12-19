import { setImmediate } from 'node:timers/promises'
import { defineCommand } from '../types/bot.ts'

export default defineCommand({
  name: 'ping',
  description: 'Demora local',
  async run({ reply, format }) {
    const start = performance.now()
    await setImmediate()
    const elapsed = (performance.now() - start).toFixed(2)
    return reply(format('Pong', ['Ciclo de Node  ·  ' + elapsed + ' ms']))
  }
})
