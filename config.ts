import { readOwner } from './src/lib/yae.ts'

const config = {
  name: 'Miyako',
  author: 'ABRAHAN-M',
  prefix: ['.', '#'],
  owner: process.env.MIYAKO_OWNER ?? readOwner(),
  owners: [] as string[],
  public: true,

  banner: './src/assets/banner.jpg',
  theme: {
    icon: '✦',
    bullet: '›',
    separator: '─',
    footer: 'BY ABRAHAN-M'
  },

  messages: {
    owner: 'Este comando es exclusivo de mi creador.',
    error: 'No pude completar el comando.'
  },

  connection: {
    online: false,
    autoRead: false,
    reconnect: true,
    maxRetries: 10,
    timeout: 30_000
  },

  limits: {
    recentIds: 1024,
    concurrency: 8
  }
}

export type Config = typeof config
export default config
