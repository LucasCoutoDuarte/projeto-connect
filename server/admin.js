// Dá acesso ao painel a uma conta do banco local. Uso:
//   npm run admin -- email@exemplo.com
// Pare o `npm run dev` antes: o banco local aceita um processo por vez.
import { startLocal } from './dev.js'

const email = process.argv[2]?.trim().toLowerCase()
const { db } = await startLocal()
const { rows } = await db.query(
  'update users set is_admin = true where email = $1 returning email',
  [email ?? '']
)
console.log(
  rows.length > 0
    ? `${email} agora acessa o painel.`
    : 'Nenhuma conta com este e-mail. Crie a conta no site primeiro.'
)
await db.close()
