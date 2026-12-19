import type { Config } from '../../config.ts'
import type { stellar } from '../lib/stellar.ts'

export interface MessageKey {
  remoteJid?: string
  remoteJidAlt?: string
  participant?: string
  participantAlt?: string
  id?: string
  fromMe?: boolean
}

export interface Incoming {
  key: MessageKey
  message?: {
    conversation?: string
    extendedTextMessage?: { text?: string }
    imageMessage?: { caption?: string }
    videoMessage?: { caption?: string }
  }
}

export type Content = { text: string } | { image: { url: string }, caption: string }

export interface Client {
  sendMessage(jid: string, body: Content, options: { quoted: Incoming }): Promise<unknown>
  readMessages(keys: MessageKey[]): Promise<unknown>
  signalRepository?: { lidMapping?: { getPNForLID(id: string): Promise<string | null | undefined> } }
}

export interface Context {
  config: Config
  args: string[]
  prefix: string
  commands: readonly Command[]
  reply(text: string): Promise<unknown>
  send(body: Content): Promise<unknown>
  format(title: string, lines: string[]): string
  stellar: typeof stellar
}

export interface Command {
  name: string
  description: string
  aliases?: string[]
  ownerOnly?: boolean
  run(context: Context): Promise<unknown>
}

export function defineCommand(command: Command) {
  return command
}
