import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { jobs } from '@/lib/db/schema'
import { asc, gt } from 'drizzle-orm'
import { headers } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET() {
  const now = new Date()

  try {
    const rows = await db.select().from(jobs).where(gt(jobs.expiresAt, now)).orderBy(asc(jobs.createdAt))
    return NextResponse.json(rows)
  } catch {
    return NextResponse.json({ error: 'Job listings are temporarily unavailable.' }, { status: 503 })
  }
}

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()
  const role = typeof body.role === 'string' ? body.role.trim() : ''
  const company = typeof body.company === 'string' ? body.company.trim() : ''
  const location = typeof body.location === 'string' ? body.location.trim() : ''
  const details = typeof body.details === 'string' ? body.details.trim() : ''
  const applyUrl = typeof body.applyUrl === 'string' ? body.applyUrl.trim() : null
  if (!role || !company || !location || details.length > 3000) return NextResponse.json({ error: 'Please complete the company, role, and location fields. Details must be 3,000 characters or fewer.' }, { status: 400 })

  const now = new Date()
  const [job] = await db.insert(jobs).values({ id: crypto.randomUUID(), role, company, location, details, applyUrl, createdAt: now, expiresAt: new Date(now.getTime() + 1000 * 60 * 60 * 24 * 60), userId: session.user.id }).returning()
  return NextResponse.json(job, { status: 201 })
}
