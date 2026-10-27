import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, BriefcaseBusiness, MapPin } from 'lucide-react'
import { and, eq, gt } from 'drizzle-orm'
import { db } from '@/lib/db'
import { jobs } from '@/lib/db/schema'

export const dynamic = 'force-dynamic'

export default async function JobDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const [job] = await db.select().from(jobs).where(and(eq(jobs.id, id), gt(jobs.expiresAt, new Date())))
  if (!job) notFound()
  return <main className="min-h-screen bg-[#f7f7f4] text-[#1f2824]"><header className="mx-auto flex max-w-4xl items-center justify-between px-6 py-6"><Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-[-0.04em]"><span className="grid size-8 place-items-center rounded-lg bg-[#194d3b] text-sm text-white">J</span>Jobtown</Link><Link href="/" className="flex items-center gap-2 text-sm font-medium text-[#53645a] underline underline-offset-4"><ArrowLeft className="size-4" />All jobs</Link></header><article className="mx-auto max-w-4xl px-6 pb-24 pt-12"><div className="rounded-3xl border border-[#dfe4dd] bg-white p-7 shadow-sm sm:p-12"><div className="grid size-14 place-items-center rounded-2xl bg-[#edf2ec] text-[#315e4c]"><BriefcaseBusiness className="size-6" /></div><p className="mt-8 text-sm font-semibold text-[#aa6840]">{job.company}</p><h1 className="mt-2 break-words text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">{job.role}</h1><p className="mt-5 flex items-center gap-2 text-sm text-[#748078]"><MapPin className="size-4" />{job.location}</p><div className="my-10 h-px bg-[#e7ebe5]" /><h2 className="text-lg font-semibold">About the role</h2><p className="mt-4 max-w-2xl whitespace-pre-wrap break-words text-base leading-8 text-[#66716b]">{job.details}</p>{job.applyUrl && <a href={job.applyUrl} target="_blank" rel="noreferrer" className="mt-8 inline-flex rounded-full bg-[#194d3b] px-5 py-3 text-sm font-semibold text-white underline decoration-2 underline-offset-4">Apply now</a>}</div></article></main>
}
