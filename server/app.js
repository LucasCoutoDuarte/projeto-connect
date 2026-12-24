import { activities } from '../src/constants/activities.js'
import { checkPassword, hashPassword, newToken, sha256 } from './security.js'
import { HttpError, schemas, validate } from './validation.js'

const COOKIE = 'sessao'
const SESSION_DAYS = 30
const MAX_BODY = 20_000
const UNIQUE_VIOLATION = '23505'

const publicUser = (row) => ({
  name: row.name,
  email: row.email,
  city: row.city,
  bio: row.bio,
  interests: row.interests,
  isAdmin: row.is_admin,
  createdAt: row.created_at,
})

async function readJson(request) {
  // Formulários de outros sites não conseguem enviar este tipo de conteúdo.
  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    throw new HttpError(415, 'Envie os dados em JSON.')
  }
  const body = await request.text()
  if (body.length > MAX_BODY) throw new HttpError(413, 'Dados grandes demais.')
  try {
    return JSON.parse(body)
  } catch {
    throw new HttpError(400, 'JSON inválido.')
  }
}

function readToken(request) {
  const cookies = request.headers.get('cookie')?.split(/;\s*/) ?? []
  const found = cookies.find((cookie) => cookie.startsWith(`${COOKIE}=`))
  return found?.slice(COOKIE.length + 1)
}

function getPath(url) {
  // Na Vercel, a regra em vercel.json também envia o caminho em `rota`.
  const path = url.pathname.replace(/^\/api(\/index)?\/?/, '')
  return path || (url.searchParams.get('rota') ?? '')
}

// `db` precisa ter query(texto, parâmetros) e devolver { rows }.
export function createApp({ db, secure }) {
  const query = async (text, params) => (await db.query(text, params)).rows

  const cookie = (token, maxAge) =>
    `${COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}` +
    (secure ? '; Secure' : '')

  async function limit(name, identifier, max, minutes) {
    await query('delete from rate_limits where reset_at < now()')
    const [row] = await query(
      `insert into rate_limits (key, count, reset_at)
       values ($1, 1, now() + make_interval(mins => $2::int))
       on conflict (key) do update set count = rate_limits.count + 1
       returning count`,
      [`${name}:${sha256(identifier)}`, minutes]
    )
    if (row.count > max) {
      throw new HttpError(429, 'Muitas tentativas. Tente de novo mais tarde.')
    }
  }

  async function startSession(userId) {
    const token = newToken()
    await query('delete from sessions where expires_at < now()')
    await query(
      `insert into sessions (token_hash, user_id, expires_at)
       values ($1, $2, now() + make_interval(days => $3::int))`,
      [sha256(token), userId, SESSION_DAYS]
    )
    return { 'set-cookie': cookie(token, SESSION_DAYS * 24 * 60 * 60) }
  }

  async function findUser({ request }) {
    const token = readToken(request)
    if (!token) return null
    const [user] = await query(
      `select users.* from sessions join users on users.id = sessions.user_id
       where token_hash = $1 and expires_at > now()`,
      [sha256(token)]
    )
    return user ?? null
  }

  async function requireUser(context) {
    const user = await findUser(context)
    if (!user) throw new HttpError(401, 'Entre na sua conta para continuar.')
    return user
  }

  async function requirePassword(user, password) {
    await limit('senha', String(user.id), 10, 15)
    if (!(await checkPassword(password, user.password_hash))) {
      throw new HttpError(403, 'Senha incorreta.')
    }
  }

  async function sessionBody(user) {
    if (!user) return { user: null, participations: [] }
    const rows = await query(
      `select activity_id from participations
       where user_id = $1 order by created_at`,
      [user.id]
    )
    return {
      user: publicUser(user),
      participations: rows.map((row) => row.activity_id),
    }
  }

  function requireActivity(id) {
    if (!Object.hasOwn(activities, id)) {
      throw new HttpError(404, 'Atividade não encontrada.')
    }
  }

  const routes = {
    'GET sessao': async (context) => ({
      body: await sessionBody(await findUser(context)),
    }),

    'POST sessao': async ({ request, ip }) => {
      const data = validate(schemas.login, await readJson(request))
      await limit('login-ip', ip, 50, 15)
      await limit('login', `${ip}|${data.email}`, 10, 15)
      const [user] = await query('select * from users where email = $1', [
        data.email,
      ])
      if (!(await checkPassword(data.password, user?.password_hash))) {
        throw new HttpError(401, 'E-mail ou senha incorretos.')
      }
      return {
        headers: await startSession(user.id),
        body: await sessionBody(user),
      }
    },

    'DELETE sessao': async ({ request }) => {
      const token = readToken(request)
      if (token) {
        await query('delete from sessions where token_hash = $1', [
          sha256(token),
        ])
      }
      return { status: 204, headers: { 'set-cookie': cookie('', 0) } }
    },

    'POST conta': async ({ request, ip }) => {
      const data = validate(schemas.signup, await readJson(request))
      await limit('conta', ip, 10, 60)
      const [user] = await query(
        `insert into users (name, email, password_hash) values ($1, $2, $3)
         on conflict (email) do nothing returning *`,
        [data.name, data.email, await hashPassword(data.password)]
      )
      if (!user) {
        throw new HttpError(409, 'Já existe uma conta com este e-mail.', {
          email: 'Este e-mail já tem conta.',
        })
      }
      return {
        status: 201,
        headers: await startSession(user.id),
        body: await sessionBody(user),
      }
    },

    'PATCH conta': async (context) => {
      const user = await requireUser(context)
      const data = validate(schemas.profile, await readJson(context.request))
      const [updated] = await query(
        `update users set name = $2, city = $3, bio = $4, interests = $5
         where id = $1 returning *`,
        [user.id, data.name, data.city, data.bio, data.interests]
      )
      return { body: await sessionBody(updated) }
    },

    'DELETE conta': async (context) => {
      const user = await requireUser(context)
      const data = validate(
        schemas.deleteAccount,
        await readJson(context.request)
      )
      await requirePassword(user, data.password)
      await query('delete from users where id = $1', [user.id])
      return { status: 204, headers: { 'set-cookie': cookie('', 0) } }
    },

    'PUT conta/senha': async (context) => {
      const user = await requireUser(context)
      const data = validate(
        schemas.changePassword,
        await readJson(context.request)
      )
      await requirePassword(user, data.currentPassword)
      await query('update users set password_hash = $2 where id = $1', [
        user.id,
        await hashPassword(data.newPassword),
      ])
      // Encerra a conta aberta em outros aparelhos.
      await query('delete from sessions where user_id = $1', [user.id])
      return { status: 204, headers: await startSession(user.id) }
    },

    'PUT participacoes/:id': async (context) => {
      requireActivity(context.id)
      const user = await requireUser(context)
      await query(
        `insert into participations (user_id, activity_id) values ($1, $2)
         on conflict do nothing`,
        [user.id, context.id]
      )
      return { body: await sessionBody(user) }
    },

    'DELETE participacoes/:id': async (context) => {
      requireActivity(context.id)
      const user = await requireUser(context)
      await query(
        'delete from participations where user_id = $1 and activity_id = $2',
        [user.id, context.id]
      )
      return { body: await sessionBody(user) }
    },

    'POST empresas': async ({ request, ip }) => {
      const data = validate(schemas.company, await readJson(request))
      await limit('empresa', ip, 10, 60)
      try {
        await query(
          `insert into companies
             (name, cnpj, contact_name, email, phone, city, message)
           values ($1, $2, $3, $4, $5, $6, $7)`,
          [
            data.name,
            data.cnpj,
            data.contactName,
            data.email,
            data.phone,
            data.city,
            data.message,
          ]
        )
      } catch (error) {
        if (error.code !== UNIQUE_VIOLATION) throw error
        throw new HttpError(409, 'Esta empresa já está cadastrada.', {
          cnpj: 'Este CNPJ já está cadastrado.',
        })
      }
      return { status: 201, body: { ok: true } }
    },

    'GET painel': async (context) => {
      const user = await requireUser(context)
      if (!user.is_admin) {
        throw new HttpError(403, 'Só a equipe do projeto pode ver esta página.')
      }
      const participations = await query(
        `select users.name, users.email, activity_id as "activityId",
                participations.created_at as "createdAt"
         from participations join users on users.id = participations.user_id
         order by participations.created_at desc limit 500`
      )
      const companies = await query(
        `select name, cnpj, contact_name as "contactName", email, phone, city,
                message, created_at as "createdAt"
         from companies order by created_at desc limit 500`
      )
      return { body: { participations, companies } }
    },
  }

  async function route(request) {
    const [resource, id, ...rest] = getPath(new URL(request.url)).split('/')
    const base = `${request.method} ${resource}`
    const exact = id === undefined ? base : `${base}/${id}`
    const handler =
      rest.length > 0
        ? undefined
        : (routes[exact] ?? (id ? routes[`${base}/:id`] : undefined))
    if (!handler) throw new HttpError(404, 'Endereço não encontrado.')
    // Na Vercel, x-real-ip é definido pela própria plataforma.
    const ip = request.headers.get('x-real-ip') ?? 'local'
    return handler({ request, id, ip })
  }

  return async function handle(request) {
    let result
    try {
      result = await route(request)
    } catch (error) {
      if (error instanceof HttpError) {
        result = {
          status: error.status,
          body: { error: error.message, fields: error.fields },
        }
      } else {
        console.error(error)
        result = {
          status: 500,
          body: { error: 'Algo deu errado. Tente de novo em instantes.' },
        }
      }
    }
    const { status = 200, headers, body } = result
    return new Response(body ? JSON.stringify(body) : null, {
      status,
      headers: {
        'cache-control': 'no-store',
        ...(body && { 'content-type': 'application/json; charset=utf-8' }),
        ...headers,
      },
    })
  }
}
