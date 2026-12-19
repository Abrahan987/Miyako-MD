declare module 'baileys' {
  type Client = import('./bot.ts').Client
  type Incoming = import('./bot.ts').Incoming
  type Version = [number, number, number]
  interface Change {
    connection?: 'open' | 'close' | 'connecting'
    lastDisconnect?: { error?: { output?: { statusCode?: number } } }
  }
  interface Events {
    'creds.update': unknown
    'connection.update': Change
    'messages.upsert': { type: string, messages: Incoming[] }
  }
  interface Socket extends Client {
    ev: {
      on<K extends keyof Events>(name: K, listener: (data: Events[K]) => void): void
      off<K extends keyof Events>(name: K, listener: (data: Events[K]) => void): void
    }
  }
  export function useMultiFileAuthState(folder: string): Promise<{ state: object, saveCreds(): Promise<void> }>
  export function fetchLatestWaWebVersion(options: { signal: AbortSignal }): Promise<{ version: Version }>
  export const DisconnectReason: Record<'loggedOut' | 'forbidden' | 'badSession' | 'connectionReplaced' | 'multideviceMismatch', number>
  export function makeWASocket(options: {
    auth: object
    printQRInTerminal: boolean
    version: Version
    connectTimeoutMs: number
    markOnlineOnConnect: boolean
    syncFullHistory: boolean
    shouldSyncHistoryMessage: () => boolean
  }): Socket
}
