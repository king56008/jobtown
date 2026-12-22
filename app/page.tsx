import { and, desc, gt } from 'drizzle-orm'
import JobtownDashboard from '@/components/jobtown-dashboard'
import { db } from '@/lib/db'
import { jobs } from '@/lib/db/schema'
import { addCalendarMonths } from '@/lib/dates'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const now = new Date()
  let rows: (typeof jobs.$inferSelect)[] = []
  let jobsUnavailable = false

  try {
    rows = await db.select().from(jobs).where(and(gt(jobs.expiresAt, now), gt(jobs.createdAt, addCalendarMonths(now, -1)))).orderBy(desc(jobs.createdAt))
  } catch {
    jobsUnavailable = true
  }

  return <JobtownDashboard jobs={rows.map((job) => ({ ...job, posted: job.createdAt.toLocaleDateString() }))} jobsUnavailable={jobsUnavailable} />
}
