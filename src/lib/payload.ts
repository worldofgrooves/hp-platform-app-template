import { getPayload, type Payload } from 'payload'
import config from '@/payload.config'

const emptyPaginated = <T>() => ({
  docs: [] as T[],
  totalDocs: 0,
  totalPages: 0,
  page: 1,
  pagingCounter: 1,
  hasPrevPage: false,
  hasNextPage: false,
  prevPage: null as number | null,
  nextPage: null as number | null,
  limit: 0,
})

// Stub Payload client returned when init fails (e.g., serverless cold-start
// without a persistent DB). Keeps the public template demo URL rendering
// instead of throwing a 500.
const stubPayload = {
  find: async () => emptyPaginated(),
  findByID: async () => null,
  findGlobal: async () => null,
  create: async () => null,
  update: async () => null,
  delete: async () => null,
} as unknown as Payload

let cached: Payload | null = null

export async function getPayloadClient(): Promise<Payload> {
  if (cached) return cached
  try {
    cached = await getPayload({ config })
    return cached
  } catch (err) {
    // Surface to logs but never crash the render. Pages already use
    // safeQuery() with sensible fallbacks for empty result sets.
    console.error('[payload] init failed, serving stub client:', err)
    return stubPayload
  }
}

/**
 * Safe query wrapper for CMS pages. Returns fallback value if DB tables
 * are not yet created (e.g., during build before migrations have run) or
 * if the underlying Payload init returned a stub.
 */
export async function safeQuery<T>(
  queryFn: () => Promise<T>,
  fallback: T,
): Promise<T> {
  try {
    const result = await queryFn()
    return result ?? fallback
  } catch {
    return fallback
  }
}
