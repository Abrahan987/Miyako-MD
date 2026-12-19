import config from './config.ts'
import { createHandler } from './handler.ts'
import { loadCommands } from './src/core/commands.ts'
import { start } from './src/core/connection.ts'
import { phone } from './src/lib/identity.ts'

if (![config.owner, ...config.owners].every(n => /^\d{7,15}$/.test(phone(n)))) {
  throw new Error('Configura MIYAKO_OWNER o YAE_CONFIG antes de iniciar')
}
const commands = await loadCommands()
console.log(config.theme.icon, config.name, '·', commands.length, 'comandos')
await start(createHandler(config, commands))
