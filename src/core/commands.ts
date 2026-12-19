import { readdir } from 'node:fs/promises'
import type { Command } from '../types/bot.ts'

export async function loadCommands() {
  const folder = new URL('../plugins/', import.meta.url)
  const commands: Command[] = []
  for (const file of (await readdir(folder)).sort()) {
    if (!file.endsWith('.ts') || file.endsWith('.d.ts')) continue
    const { default: command } = await import(new URL(file, folder).href)
    if (!command?.name || typeof command.run !== 'function') throw new Error('Plugin inválido: ' + file)
    commands.push(command)
  }
  return commands
}

export function indexCommands(commands: Command[]) {
  const index = new Map<string, Command>()
  for (const command of commands) {
    for (const name of [command.name, ...command.aliases ?? []]) {
      const key = name.toLowerCase()
      if (!key || /\s/.test(key) || index.has(key)) throw new Error('Comando inválido o duplicado: ' + key)
      index.set(key, command)
    }
  }
  return index
}
