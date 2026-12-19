import { readFileSync } from 'node:fs'

export function readYae(path?: string) {
  if (!path) return { owner: '', key: '' }
  const source = readFileSync(path, 'utf8')
  const owner = source.match(/^\s*global\.owner\s*=\s*(['"])(\+?\d{7,15})\1\s*;?\s*$/m)?.[2]
  const key = source.match(/^\s*global\.key\s*=\s*(['"])([^'"\r\n]*)\1\s*;?\s*$/m)?.[2]
  if (!owner || key === undefined) throw new Error('Revisa global.owner y global.key en YAE_CONFIG')
  return { owner, key }
}
