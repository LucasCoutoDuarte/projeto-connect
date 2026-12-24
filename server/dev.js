import { mkdir, readFile } from 'node:fs/promises'
import { PGlite } from '@electric-sql/pglite'
import { createApp } from './app.js'

export const readSchema = () =>
  readFile(new URL('./schema.sql', import.meta.url), 'utf8')

// Banco local, guardado em .data/. Nunca usa o banco de produção.
async function start() {
  await mkdir('.data', { recursive: true })
  const db = await PGlite.create('.data/banco')
  await db.exec(await readSchema())
  return { db, handle: createApp({ db, secure: false }) }
}

let started
export const startLocal = () => (started ??= start())

async function toRequest(req) {
  const chunks = []
  for await (const chunk of req) chunks.push(chunk)
  const hasBody = chunks.length > 0
  return new Request(`http://${req.headers.host}${req.originalUrl}`, {
    method: req.method,
    headers: Object.entries(req.headers).filter(
      ([, value]) => typeof value === 'string'
    ),
    body: hasBody ? Buffer.concat(chunks) : undefined,
  })
}

export async function localApi(req, res, next) {
  try {
    const { handle } = await startLocal()
    const response = await handle(await toRequest(req))
    res.statusCode = response.status
    response.headers.forEach((value, name) => res.setHeader(name, value))
    res.end(await response.text())
  } catch (error) {
    next(error)
  }
}
