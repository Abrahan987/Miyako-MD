import config from './config.ts'
import { createHandler } from './handler.ts'
import { loadCommands } from './src/core/commands.ts'
import { start } from './src/core/connection.ts'

const commands = await loadCommands()
console.log(config.theme.icon, config.name, '·', commands.length, 'comandos')
await start(createHandler(config, commands))
