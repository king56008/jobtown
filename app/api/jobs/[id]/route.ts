import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { jobs } from '@/lib/db/schema'
import { and, eq } from 'drizzle-orm'
import { headers } from 'next/headers'
import { NextResponse } from 'next/server'

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  const deleted = await db.delete(jobs)
    .where(and(eq(jobs.id, id), eq(jobs.userId, session.user.id)))
    .returning({ id: jobs.id })

  if (deleted.length === 0) return NextResponse.json({ error: 'Job not found' }, { status: 404 })
  return new NextResponse(null, { status: 204 })
}
