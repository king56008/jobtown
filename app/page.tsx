import { desc, gt } from 'drizzle-orm'
import JobtownDashboard from '@/components/jobtown-dashboard'
import { db } from '@/lib/db'
import { jobs } from '@/lib/db/schema'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const now = new Date()
  let rows: (typeof jobs.$inferSelect)[] = []
  let jobsUnavailable = false

  try {
    rows = await db.select().from(jobs).where(gt(jobs.expiresAt, now)).orderBy(desc(jobs.createdAt))
  } catch (error) {
    console.error('Failed to load job listings', error)
    jobsUnavailable = true
  }

  return <JobtownDashboard jobs={rows.map((job) => ({ ...job, posted: job.createdAt.toLocaleDateString() }))} jobsUnavailable={jobsUnavailable} />
}
