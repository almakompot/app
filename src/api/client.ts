const BASE_URL = import.meta.env.VITE_API_URL || '/api'

export class ApiError extends Error {
  status: number
  body: string

  constructor(status: number, body: string) {
    super(`API error ${status}: ${body}`)
    this.status = status
    this.body = body
  }
}

async function parseJsonResponse<T>(res: Response): Promise<T> {
  const text = await res.text()
  if (text.trimStart().startsWith('<')) {
    throw new Error(
      `Expected JSON from API but received HTML. The backend at "${BASE_URL}" may be unreachable. Response starts with: ${text.slice(0, 120)}`,
    )
  }
  try {
    return JSON.parse(text) as T
  } catch {
    throw new Error(
      `Failed to parse API response as JSON. Response starts with: ${text.slice(0, 120)}`,
    )
  }
}

export async function apiFetch<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...init?.headers },
    ...init,
  })
  if (!res.ok) throw new ApiError(res.status, await res.text())
  return parseJsonResponse<T>(res)
}

export async function apiPost<T>(
  path: string,
  body: FormData | Record<string, unknown>,
): Promise<T> {
  const isFormData = body instanceof FormData
  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'POST',
    headers: isFormData ? {} : { 'Content-Type': 'application/json' },
    body: isFormData ? body : JSON.stringify(body),
  })
  if (!res.ok) throw new ApiError(res.status, await res.text())
  return parseJsonResponse<T>(res)
}

export async function apiPatch<T>(
  path: string,
  body: Record<string, unknown>,
): Promise<T> {
  return apiFetch<T>(path, {
    method: 'PATCH',
    body: JSON.stringify(body),
  })
}
