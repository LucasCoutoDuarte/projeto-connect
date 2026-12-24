import {
  createHash,
  randomBytes,
  scrypt as scryptCallback,
  timingSafeEqual,
} from 'node:crypto'
import { promisify } from 'node:util'

const scrypt = promisify(scryptCallback)
const OPTIONS = { N: 2 ** 15, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }

export const sha256 = (text) => createHash('sha256').update(text).digest('hex')
export const newToken = () => randomBytes(32).toString('base64url')

export async function hashPassword(password) {
  const salt = randomBytes(16)
  const hash = await scrypt(password, salt, 64, OPTIONS)
  return `${salt.toString('hex')}:${hash.toString('hex')}`
}

// Sem hash salvo (e-mail desconhecido), faz a mesma conta para que o tempo de
// resposta não revele quais e-mails têm conta.
export async function checkPassword(password, stored) {
  const [salt, hash] = (stored ?? `${'0'.repeat(32)}:${'0'.repeat(128)}`)
    .split(':')
    .map((part) => Buffer.from(part, 'hex'))
  const actual = await scrypt(password, salt, 64, OPTIONS)
  return timingSafeEqual(actual, hash) && Boolean(stored)
}
