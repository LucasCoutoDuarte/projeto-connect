export class ApiError extends Error {
  constructor(message, fields = {}, status = 0) {
    super(message)
    this.fields = fields
    this.status = status
  }
}

export async function api(method, path, data) {
  let response
  try {
    response = await fetch(`/api/${path}`, {
      method,
      ...(data && {
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }),
    })
  } catch {
    throw new ApiError('Sem conexão com o servidor. Tente de novo.')
  }

  if (response.status === 204) return null
  const body = await response.json().catch(() => null)
  if (!response.ok || !body) {
    throw new ApiError(
      body?.error ?? 'Algo deu errado. Tente de novo em instantes.',
      body?.fields,
      response.status
    )
  }
  return body
}
