import type { Client, MessageKey } from '../types/bot.ts'

export function phone(value: string) {
  return value.trim().replace(/^\+/, '')
}

export async function senderNumber(client: Client, key: MessageKey) {
  const group = key.remoteJid?.endsWith('@g.us')
  const jid = group ? key.participant : key.remoteJid
  if (!jid) return
  let actual = jid
  if (jid.endsWith('@lid')) {
    const alt = group ? key.participantAlt : key.remoteJidAlt
    actual = alt?.endsWith('@s.whatsapp.net') ? alt :
      await client.signalRepository?.lidMapping?.getPNForLID(jid) ?? ''
  }
  return /^(\d+)(?::\d+)?@s\.whatsapp\.net$/.exec(actual)?.[1]
}
