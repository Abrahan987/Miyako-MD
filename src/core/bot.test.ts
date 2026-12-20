import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import config from '../../config.ts'
import { createHandler } from '../../handler.ts'
import { readOwner } from '../lib/yae.ts'
import { loadCommands } from './commands.ts'
import type { Client, Content, Incoming } from '../types/bot.ts'

const commands = await loadCommands()
const owner = '570000000000'
function message(id: string, text: string): Incoming {
  return { key: { id, remoteJid: '123@g.us', participant: '456@lid' }, message: { conversation: text } }
}

function fixture(isPublic = true) {
  const sent: Content[] = []
  const client: Client = {
    async sendMessage(_, body) { sent.push(body) },
    async readMessages() {}
  }
  const handle = createHandler({ ...config, owner, owners: [], public: isPublic }, commands)
  return { client, handle, sent }
}

test('Acepta al owner por número o LID resuelto y rechaza LID sin correspondencia', async () => {
  const { handle, client, sent } = fixture(false)
  const msg = message('1', '.status')
  msg.key.participant = owner + '@lid'
  await handle(client, msg)
  assert.equal(sent.length, 0)
  msg.key.id = '2'
  msg.key.participantAlt = owner + ':2@s.whatsapp.net'
  await handle(client, msg)
  client.signalRepository = { lidMapping: { async getPNForLID() { return owner + '@s.whatsapp.net' } } }
  await handle(client, message('3', '#estado'))
  const dm = message('4', '.ping')
  dm.key = { id: '4', remoteJid: owner + '@s.whatsapp.net' }
  await handle(client, dm)
  assert.equal(sent.length, 3)
})

test('Filtra mensajes comunes, propios, desconocidos y duplicados', async () => {
  const { handle, client, sent } = fixture()
  const own = message('own', '.ping')
  own.key.fromMe = true
  await handle(client, own)
  for (const text of ['hola', '.desconocido', '.ping', '.ping']) await handle(client, message('m', text))
  assert.equal(sent.length, 1)
})

test('Menú de texto al fallar la imagen', async () => {
  const { handle, client, sent } = fixture()
  client.sendMessage = async (_, body) => {
    if ('image' in body) throw new Error()
    sent.push(body)
  }
  await handle(client, message('m', '#menú'))
  assert.match(JSON.stringify(sent), /#ping/)
})

test('Detecta colisiones de alias al arrancar', () => {
  assert.throws(() => createHandler(config, commands.concat(commands)), /duplicado/)
})

test('Lee literales de Yae sin ejecutar el archivo', t => {
  const dir = mkdtempSync(join(tmpdir(), 'miyako-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const path = join(dir, 'config.ts')
  assert.equal(readOwner(path), '')
  writeFileSync(path, 'global.owner = 123')
  assert.equal(readOwner(path), '')
  writeFileSync(path, ["throw new Error()", "global.owner = '" + owner + "';", 'global.key = "prueba";'].join('\r\n'))
  assert.equal(readOwner(path), owner)
})

test('Libera el cupo al completar un comando y limita los identificadores', async () => {
  const { client, sent } = fixture()
  const handle = createHandler({ ...config, limits: { ...config.limits, concurrency: 1, recentIds: 1 } }, commands)
  await Promise.all(['1', '2'].map(id => handle(client, message(id, '.ping'))))
  assert.equal(sent.length, 1)
  await handle(client, message('2', '.ping'))
  await handle(client, message('1', '.ping'))
  assert.equal(sent.length, 3)
})

test('Sin owner funcionan los comandos públicos y se deniegan los privados', async () => {
  const { client, sent } = fixture()
  const restricted = { name: 'privado', description: '', ownerOnly: true, async run() { assert.fail() } }
  const handle = createHandler({ ...config, owner: '', owners: [], public: true }, [...commands, restricted])
  await handle(client, message('x', '.status'))
  await handle(client, message('y', '.privado'))
  assert.match(JSON.stringify(sent[0]), /RAM/)
  assert.deepEqual(sent[1], { text: config.messages.owner })
})
