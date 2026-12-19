import config, { stellarKey } from '../../config.ts'

type Route = keyof typeof config.api.routes

export async function stellar(route: Route, params: Record<string, string>): Promise<Response> {
  if (!stellarKey) throw new Error('Falta STELLAR_KEY o YAE_CONFIG')
  const base = new URL(config.api.stellar)
  const url = new URL(config.api.routes[route], base)
  if (url.origin !== base.origin || url.protocol !== 'https:') throw new Error('Ruta Stellar inválida')
  url.search = new URLSearchParams({ ...params, key: stellarKey }).toString()
  const result = await fetch(url, {
    redirect: 'error',
    signal: AbortSignal.timeout(config.limits.requestTimeout)
  })
  if (!result.ok) {
    await result.body?.cancel()
    throw new Error('Stellar HTTP ' + result.status)
  }
  return result
}
