'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { ArrowLeft, BriefcaseBusiness, MapPin, Trash2 } from 'lucide-react'
import { authClient } from '@/lib/auth-client'

type Job = { id: string; role: string; company: string; location: string; details: string; applyUrl: string | null }

export default function JobDetails({ job }: { job: Job }) {
  const router = useRouter()
  const { data: session } = authClient.useSession()
  const [deleting, setDeleting] = useState(false)
  async function deleteJob() {
    if (!window.confirm('Delete this job permanently?')) return
    setDeleting(true)
    const response = await fetch(`/api/jobs/${job.id}`, { method: 'DELETE' })
    if (response.ok) router.push('/')
    else setDeleting(false)
  }
  return <main className="min-h-screen bg-[#f7f7f4] text-[#1f2824]"><header className="mx-auto flex max-w-4xl items-center justify-between px-6 py-6"><Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-[-0.04em]"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/grok_1793201548180-BaYFFVXhFZbiUC3pLOnMuBwZ9iV971.jpg" alt="Jobtown logo" className="size-9 rounded-lg object-cover" />Jobtown</Link><Link href="/" className="flex items-center gap-2 text-sm font-medium text-[#53645a] underline underline-offset-4"><ArrowLeft className="size-4" />All jobs</Link></header><article className="mx-auto max-w-4xl px-6 pb-24 pt-12"><div className="rounded-3xl border border-[#dfe4dd] bg-white p-7 shadow-sm sm:p-12"><div className="grid size-14 place-items-center rounded-2xl bg-[#edf2ec] text-[#315e4c]"><BriefcaseBusiness className="size-6" /></div><p className="mt-8 text-sm font-semibold text-[#aa6840]">{job.company}</p><h1 className="mt-2 break-words text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">{job.role}</h1><p className="mt-5 flex items-center gap-2 text-sm text-[#748078]"><MapPin className="size-4" />{job.location}</p><div className="my-10 h-px bg-[#e7ebe5]" /><h2 className="text-lg font-semibold">About the role</h2><p className="mt-4 max-w-2xl whitespace-pre-wrap break-words text-base leading-8 text-[#66716b]">{job.details}</p>{job.applyUrl && <a href={job.applyUrl} target="_blank" rel="noreferrer" className="mt-8 inline-flex rounded-full bg-[#194d3b] px-5 py-3 text-sm font-semibold text-white underline decoration-2 underline-offset-4">Apply now</a>}{session?.user && <button type="button" onClick={deleteJob} disabled={deleting} className="mt-8 flex items-center gap-2 rounded-full border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-60"><Trash2 className="size-4" />{deleting ? 'Deleting…' : 'Delete job'}</button>}</div></article></main>
}
