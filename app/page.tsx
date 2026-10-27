import { desc, gt, lte } from 'drizzle-orm'
import JobtownDashboard from '@/components/jobtown-dashboard'
import { db } from '@/lib/db'
import { jobs } from '@/lib/db/schema'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const now = new Date()
  await db.delete(jobs).where(lte(jobs.expiresAt, now))
  const rows = await db.select().from(jobs).where(gt(jobs.expiresAt, now)).orderBy(desc(jobs.createdAt))
  return <JobtownDashboard jobs={rows.map((job) => ({ ...job, posted: job.createdAt.toLocaleDateString() }))} />
}
