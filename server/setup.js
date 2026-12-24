// Cria as tabelas no banco de DATABASE_URL. Roda em todo deploy da Vercel.
import { readFile } from 'node:fs/promises'
import pg from 'pg'

const connectionString = process.env.DATABASE_URL

if (!connectionString) {
  console.warn('DATABASE_URL não definida: as tabelas não foram criadas.')
} else {
  const client = new pg.Client({ connectionString })
  await client.connect()
  try {
    await client.query(
      await readFile(new URL('./schema.sql', import.meta.url), 'utf8')
    )
    console.log('Tabelas prontas.')
  } finally {
    await client.end()
  }
}
