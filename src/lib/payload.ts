import { getPayload } from 'payload'
import config from '@/payload.config'

export async function getPayloadClient() {
  return getPayload({ config })
}

/**
 * Safe query wrapper for CMS pages. Returns fallback value if DB tables
 * are not yet created (e.g., during build before migrations have run).
 */
export async function safeQuery<T>(
  queryFn: () => Promise<T>,
  fallback: T,
): Promise<T> {
  try {
    return await queryFn()
  } catch {
    return fallback
  }
}
