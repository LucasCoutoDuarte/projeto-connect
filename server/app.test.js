import assert from 'node:assert/strict'
import { after, before, beforeEach, test } from 'node:test'
import { PGlite } from '@electric-sql/pglite'
import { createApp } from './app.js'
import { readSchema } from './dev.js'
import { isValidCnpj } from './validation.js'

let db
let handle

before(async () => {
  db = await PGlite.create()
  await db.exec(await readSchema())
  await db.exec(await readSchema())
  handle = createApp({ db, secure: true })
})
after(() => db.close())
beforeEach(() => db.exec('truncate users, companies, rate_limits cascade'))

async function call(method, path, { body, cookie } = {}) {
  const response = await handle(
    new Request(`https://teste.local/api/${path}`, {
      method,
      headers: {
        ...(body && { 'content-type': 'application/json' }),
        ...(cookie && { cookie }),
      },
      body: body && JSON.stringify(body),
    })
  )
  const text = await response.text()
  const setCookie = response.headers.get('set-cookie')
  return {
    status: response.status,
    body: text ? JSON.parse(text) : null,
    setCookie,
    cookie: setCookie?.split(';')[0],
  }
}

const ana = { name: 'Ana', email: 'Ana@Exemplo.com', password: 'senha-da-ana' }
const signup = (data = ana) => call('POST', 'conta', { body: data })

const company = {
  name: 'Empresa Teste',
  cnpj: '12.ABC.345/01DE-35',
  contactName: 'Bia',
  email: 'bia@exemplo.com',
  phone: '(34) 99999-0000',
  city: 'Uberlândia',
  message: '',
}

test('cria conta, sai e entra de novo', async () => {
  const created = await signup()
  assert.equal(created.status, 201)
  assert.match(created.setCookie, /HttpOnly; SameSite=Lax; .*Secure/)
  assert.equal(created.body.user.email, 'ana@exemplo.com')
  assert.ok(!JSON.stringify(created.body).includes('hash'))

  const { cookie } = created
  assert.equal((await call('GET', 'sessao', { cookie })).body.user.name, 'Ana')
  assert.equal((await call('DELETE', 'sessao', { cookie })).status, 204)
  assert.equal((await call('GET', 'sessao', { cookie })).body.user, null)

  const wrong = { email: ana.email, password: 'outra' }
  assert.equal((await call('POST', 'sessao', { body: wrong })).status, 401)
  assert.equal((await call('POST', 'sessao', { body: ana })).status, 200)
})

test('não guarda a senha nem o token em texto puro', async () => {
  const { cookie } = await signup()
  const { rows } = await db.query(
    'select password_hash, token_hash from users join sessions on user_id = id'
  )
  assert.ok(!rows[0].password_hash.includes(ana.password))
  assert.notEqual(rows[0].token_hash, cookie.split('=')[1])
})

test('recusa e-mail repetido e dados inválidos', async () => {
  await signup()
  assert.equal((await signup()).status, 409)
  const invalid = await signup({ name: '', email: 'x', password: '123' })
  assert.equal(invalid.status, 400)
  assert.deepEqual(Object.keys(invalid.body.fields), [
    'name',
    'email',
    'password',
  ])
})

test('sessão vencida não vale', async () => {
  const { cookie } = await signup()
  await db.query("update sessions set expires_at = now() - interval '1 day'")
  assert.equal((await call('GET', 'sessao', { cookie })).body.user, null)
})

test('salva e retira inscrições só de quem está na conta', async () => {
  const path = 'participacoes/aulas-tecnologia'
  assert.equal((await call('PUT', path)).status, 401)
  const { cookie } = await signup()
  await call('PUT', path, { cookie })
  const twice = await call('PUT', path, { cookie })
  assert.deepEqual(twice.body.participations, ['aulas-tecnologia'])
  const unknown = await call('PUT', 'participacoes/constructor', { cookie })
  assert.equal(unknown.status, 404)

  const other = await signup({ ...ana, email: 'outra@exemplo.com' })
  await call('DELETE', path, { cookie: other.cookie })
  const mine = await call('GET', 'sessao', { cookie })
  assert.deepEqual(mine.body.participations, ['aulas-tecnologia'])
  const removed = await call('DELETE', path, { cookie })
  assert.deepEqual(removed.body.participations, [])
})

test('atualiza o perfil sem permitir virar administrador', async () => {
  const { cookie } = await signup()
  const body = {
    name: 'Ana Lima',
    city: 'Uberlândia',
    bio: '',
    interests: ['Design', ' Design ', 'Idioma'],
    isAdmin: true,
    is_admin: true,
  }
  const { user } = (await call('PATCH', 'conta', { cookie, body })).body
  assert.equal(user.name, 'Ana Lima')
  assert.deepEqual(user.interests, ['Design', 'Idioma'])
  assert.equal(user.isAdmin, false)
})

test('troca a senha e encerra as outras sessões', async () => {
  const first = await signup()
  const second = await call('POST', 'sessao', { body: ana })
  const change = (currentPassword) =>
    call('PUT', 'conta/senha', {
      cookie: first.cookie,
      body: { currentPassword, newPassword: 'senha-nova-1' },
    })
  assert.equal((await change('errada')).status, 403)
  const changed = await change(ana.password)
  assert.equal(changed.status, 204)
  const session = (cookie) => call('GET', 'sessao', { cookie })
  assert.equal((await session(second.cookie)).body.user, null)
  assert.equal((await session(changed.cookie)).body.user.name, 'Ana')
})

test('exclui a conta e as inscrições', async () => {
  const { cookie } = await signup()
  await call('PUT', 'participacoes/acompanhamento', { cookie })
  const wrong = { password: 'errada' }
  const right = { password: ana.password }
  assert.equal(
    (await call('DELETE', 'conta', { cookie, body: wrong })).status,
    403
  )
  assert.equal(
    (await call('DELETE', 'conta', { cookie, body: right })).status,
    204
  )
  const { rows } = await db.query('select * from participations')
  assert.equal(rows.length, 0)
})

test('cadastra empresa uma vez por CNPJ', async () => {
  assert.equal((await call('POST', 'empresas', { body: company })).status, 201)
  assert.equal((await call('POST', 'empresas', { body: company })).status, 409)
  const invalid = { ...company, cnpj: '11.111.111/1111-11' }
  assert.equal((await call('POST', 'empresas', { body: invalid })).status, 400)
})

test('valida CNPJ numérico e alfanumérico', () => {
  assert.ok(isValidCnpj('00000000000191'))
  assert.ok(isValidCnpj('12ABC34501DE35'))
  assert.ok(!isValidCnpj('00000000000192'))
  assert.ok(!isValidCnpj('12ABC34501DE36'))
})

test('só administradores veem o painel', async () => {
  const { cookie } = await signup()
  await call('PUT', 'participacoes/acompanhamento', { cookie })
  await call('POST', 'empresas', { body: company })
  assert.equal((await call('GET', 'painel')).status, 401)
  assert.equal((await call('GET', 'painel', { cookie })).status, 403)
  await db.query('update users set is_admin = true')
  const { body } = await call('GET', 'painel', { cookie })
  assert.equal(body.participations[0].email, 'ana@exemplo.com')
  assert.equal(body.companies[0].cnpj, '12ABC34501DE35')
})

test('limita tentativas de login', async () => {
  await signup()
  const body = { email: ana.email, password: 'errada' }
  for (let i = 0; i < 10; i += 1) {
    assert.equal((await call('POST', 'sessao', { body })).status, 401)
  }
  assert.equal((await call('POST', 'sessao', { body: ana })).status, 429)
})

test('recusa corpo que não é JSON e endereço desconhecido', async () => {
  const response = await handle(
    new Request('https://teste.local/api/empresas', {
      method: 'POST',
      body: 'name=x',
    })
  )
  assert.equal(response.status, 415)
  assert.equal((await call('GET', 'nada')).status, 404)
  assert.equal((await call('GET', 'sessao/a/b')).status, 404)
})

test('entende o caminho enviado pela regra da Vercel', async () => {
  const response = await handle(
    new Request('https://teste.local/api?rota=sessao')
  )
  assert.equal(response.status, 200)
})
