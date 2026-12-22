import { notFound } from 'next/navigation'
import { and, eq, gt } from 'drizzle-orm'
import { db } from '@/lib/db'
import { jobs } from '@/lib/db/schema'
import JobDetails from '@/components/job-details'
import { addCalendarMonths } from '@/lib/dates'

export const dynamic = 'force-dynamic'

export default async function JobDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const now = new Date()
  const oneMonthAgo = addCalendarMonths(now, -1)
  const [job] = await db.select().from(jobs).where(and(eq(jobs.id, id), gt(jobs.expiresAt, now), gt(jobs.createdAt, oneMonthAgo)))
  if (!job) notFound()
  return <JobDetails job={job} />
}
