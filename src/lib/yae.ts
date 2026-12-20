import { existsSync, readFileSync } from 'node:fs'
import { loadEnvFile } from 'node:process'

if (existsSync('.env')) loadEnvFile()

export function readOwner(path = process.env.YAE_CONFIG): string {
  if (!path) return ''
  try {
    const source = readFileSync(path, 'utf8')
    return source.match(/^\s*global\.owner\s*=\s*(['"])(\+?\d{7,15})\1\s*;?\s*$/m)?.[2] ?? ''
  } catch {
    return ''
  }
}
