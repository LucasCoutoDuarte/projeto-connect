import { attachDatabasePool } from '@vercel/functions'
import pg from 'pg'
import { createApp } from '../server/app.js'

const connectionString = process.env.DATABASE_URL

function start() {
  const pool = new pg.Pool({ connectionString, max: 5 })
  attachDatabasePool(pool)
  return createApp({ db: pool, secure: true })
}

const handle = connectionString
  ? start()
  : () =>
      Response.json(
        { error: 'O banco de dados ainda não foi configurado.' },
        { status: 503 }
      )

export default { fetch: (request) => handle(request) }
