export class HttpError extends Error {
  constructor(status, message, fields) {
    super(message)
    this.status = status
    this.fields = fields
  }
}

function checkDigit(characters) {
  let weight = 2
  let sum = 0
  for (const character of [...characters].reverse()) {
    sum += (character.charCodeAt(0) - 48) * weight
    weight = weight === 9 ? 2 : weight + 1
  }
  const rest = sum % 11
  return rest < 2 ? 0 : 11 - rest
}

// Aceita o CNPJ numérico e o alfanumérico, emitido desde julho de 2026.
export function isValidCnpj(cnpj) {
  if (!/^[A-Z0-9]{12}\d{2}$/.test(cnpj) || /^(.)\1+$/.test(cnpj)) return false
  const base = cnpj.slice(0, 12)
  const first = checkDigit(base)
  return cnpj.endsWith(`${first}${checkDigit(base + first)}`)
}

const text = (max, { required = true } = {}) => (value) => {
  const clean = typeof value === 'string' ? value.trim() : ''
  if (required && !clean) return { error: 'Preencha este campo.' }
  if (clean.length > max) return { error: `Use no máximo ${max} caracteres.` }
  return { value: clean }
}

const email = (value) => {
  const result = text(254)(value)
  if (result.error) return result
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(result.value)) {
    return { error: 'Informe um e-mail válido.' }
  }
  return { value: result.value.toLowerCase() }
}

const newPassword = (value) =>
  typeof value === 'string' && value.length >= 8 && value.length <= 128
    ? { value }
    : { error: 'Use de 8 a 128 caracteres.' }

const password = (value) =>
  typeof value === 'string' && value && value.length <= 128
    ? { value }
    : { error: 'Informe a senha.' }

const cnpj = (value) => {
  const clean = String(value ?? '').toUpperCase().replace(/[\s./-]/g, '')
  return isValidCnpj(clean)
    ? { value: clean }
    : { error: 'Informe um CNPJ válido.' }
}

const phone = (value) => {
  const digits = String(value ?? '').replace(/\D/g, '')
  return digits.length >= 10 && digits.length <= 13
    ? { value: digits }
    : { error: 'Informe o telefone com DDD.' }
}

const interests = (value) => {
  if (!Array.isArray(value) || value.some((item) => typeof item !== 'string')) {
    return { error: 'Informe uma lista de interesses.' }
  }
  const clean = [...new Set(value.map((item) => item.trim()).filter(Boolean))]
  return clean.length > 10 || clean.some((item) => item.length > 40)
    ? { error: 'Use até 10 interesses, com até 40 caracteres cada.' }
    : { value: clean }
}

export const schemas = {
  signup: { name: text(100), email, password: newPassword },
  login: { email, password },
  profile: {
    name: text(100),
    city: text(100, { required: false }),
    bio: text(500, { required: false }),
    interests,
  },
  changePassword: { currentPassword: password, newPassword },
  deleteAccount: { password },
  company: {
    name: text(150),
    cnpj,
    contactName: text(100),
    email,
    phone,
    city: text(100),
    message: text(1000, { required: false }),
  },
}

export function validate(schema, data) {
  const values = {}
  const errors = {}
  for (const [name, check] of Object.entries(schema)) {
    const { value, error } = check(data?.[name])
    if (error) errors[name] = error
    else values[name] = value
  }
  if (Object.keys(errors).length > 0) {
    throw new HttpError(400, 'Confira os campos destacados.', errors)
  }
  return values
}
