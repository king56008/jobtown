import { betterAuth } from 'better-auth'
import { Pool } from 'pg'
import { pool } from '@/lib/db'

const origin = (value?: string) => (value ? (value.startsWith('http') ? value : `https://${value}`) : undefined)
const trustedOrigins = [
  'http://localhost:3000',
  origin(process.env.V0_RUNTIME_URL),
  origin(process.env.V0_DEV_APP_URL),
  origin(process.env.V0_BUILD_URL),
  origin(process.env.V0_SANDBOX_URL),
  origin(process.env.VERCEL_URL),
  origin(process.env.VERCEL_PROJECT_PRODUCTION_URL),
].filter(Boolean) as string[]

const databaseUrl = process.env.DATABASE_URL
  ? (() => {
      const url = new URL(process.env.DATABASE_URL)
      url.searchParams.set('sslmode', 'verify-full')
      return url.toString()
    })()
  : undefined

export const auth = betterAuth({
  database: new Pool({ connectionString: databaseUrl }),
  baseURL: process.env.BETTER_AUTH_URL || origin(process.env.VERCEL_PROJECT_PRODUCTION_URL) || origin(process.env.VERCEL_URL) || process.env.V0_RUNTIME_URL,
  trustedOrigins,
  emailAndPassword: { enabled: true, minPasswordLength: 12 },
  session: { expiresIn: 60 * 60, updateAge: 0 },
  databaseHooks: {
    user: {
      create: {
        before: async () => {
          const result = await pool.query<{ count: number }>('SELECT COUNT(*)::int AS count FROM "user"')
          if (result.rows[0]?.count > 0) {
            throw new Error('Admin account already exists')
          }
        },
      },
    },
  },
  ...(process.env.NODE_ENV === 'development' ? { advanced: { defaultCookieAttributes: { sameSite: 'none' as const, secure: true } } } : {}),
})
