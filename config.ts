import { readYae } from './src/lib/yae.ts'

const yae = readYae(process.env.YAE_CONFIG)

const config = {
  name: 'Miyako',
  author: 'ABRAHAN-M',
  prefix: ['.', '#'],
  owner: process.env.MIYAKO_OWNER ?? yae.owner,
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
    error: 'No pude completar el comando.',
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
    concurrency: 8,
    requestTimeout: 15_000
  },

  api: {
    stellar: 'https://api.stellarwa.xyz',
    youtube: 'https://stellarwa.xyz/youtube',
    routes: {
      chat: '/ai/chatgpt',
      interaction: '/sfw/interaction',
      pinterest: '/search/pinterest',
      tiktokSearch: '/search/tiktok',
      tiktok: '/dl/tiktok',
      instagram: '/dl/instagram',
      emojiMix: '/tools/emojimix',
      whatMusic: '/tools/whatmusic'
    }
  }
}

export const stellarKey = process.env.STELLAR_KEY ?? yae.key
export type Config = typeof config
export default config
