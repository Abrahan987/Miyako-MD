import { DisconnectReason, fetchLatestWaWebVersion, makeWASocket, useMultiFileAuthState } from 'baileys'
import type { createHandler } from '../../handler.ts'
import config from '../../config.ts'

export async function start(handle: ReturnType<typeof createHandler>) {
  const options = config.connection
  const { state, saveCreds } = await useMultiFileAuthState('./storage/session')
  const { version } = await fetchLatestWaWebVersion({ signal: AbortSignal.timeout(4000) })
  const stopCodes = new Set([
    DisconnectReason.loggedOut,
    DisconnectReason.forbidden,
    DisconnectReason.badSession,
    DisconnectReason.connectionReplaced,
    DisconnectReason.multideviceMismatch
  ])
  let attempts = 0
  let saving = Promise.resolve()

  function save() {
    saving = saving.then(saveCreds).catch(() => {
      console.error('No se pudo guardar la sesión. Revisa storage/session.')
    })
  }

  function connect() {
    const socket = makeWASocket({
      auth: state, version,
      printQRInTerminal: true,
      connectTimeoutMs: options.timeout,
      markOnlineOnConnect: options.online,
      syncFullHistory: false,
      shouldSyncHistoryMessage: () => false
    })
    socket.ev.on('creds.update', save)
    socket.ev.on('messages.upsert', ({ type, messages }) => {
      if (type !== 'notify') return
      for (const message of messages) {
        void handle(socket, message).catch(() => console.error('Mensaje inválido'))
      }
    })
    let closed = false
    socket.ev.on('connection.update', ({ connection, lastDisconnect }) => {
      if (closed) return
      if (connection === 'open') {
        attempts = 0
        console.log(config.theme.icon, config.name, 'conectada')
      }
      if (connection !== 'close') return
      closed = true
      socket.ev.off('creds.update', save)
      const code = lastDisconnect?.error?.output?.statusCode ?? 0
      if (!options.reconnect || stopCodes.has(code) || attempts >= options.maxRetries) {
        console.error('Conexión cerrada', code)
        return
      }
      const delay = Math.min(60_000, 1000 * 2 ** attempts++)
      console.log('Reconexión en', delay / 1000, 's')
      setTimeout(connect, delay)
    })
  }

  connect()
}
