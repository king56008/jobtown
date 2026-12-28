'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { BriefcaseBusiness, ChevronDown, Clock3, MapPin, Plus, Search, Send, UserRound, X } from 'lucide-react'
import { authClient } from '@/lib/auth-client'

type Job = { id: string; role: string; company: string; location: string; details: string; applyUrl?: string | null; posted: string }

type Props = { jobs: Job[]; jobsUnavailable?: boolean }

export default function JobtownDashboard({ jobs, jobsUnavailable = false }: Props) {
  const router = useRouter()
  const { data: session } = authClient.useSession()
  const signedIn = Boolean(session?.user)
  const [query, setQuery] = useState('')
  const [showMenu, setShowMenu] = useState(false)
  const [showAdd, setShowAdd] = useState(false)
  const [form, setForm] = useState({ company: '', role: '', location: '', details: '', applyUrl: '' })
  const [jobNotice, setJobNotice] = useState<string | null>(null)
  const [notificationEnabled, setNotificationEnabled] = useState(false)
  const filteredJobs = useMemo(() => {
    const searchTerm = query.trim().toLocaleLowerCase()
    if (!searchTerm) return jobs
    return jobs.filter((job) => `${job.role} ${job.company} ${job.location}`.toLocaleLowerCase().includes(searchTerm))
  }, [jobs, query])

  useEffect(() => {
    if (jobsUnavailable) return

    let firstCheck = true
    const checkForNewJobs = async () => {
      try {
        const response = await fetch('/api/jobs', { cache: 'no-store' })
        if (!response.ok) return
        const latestJobs = await response.json() as Job[]
        if (!firstCheck && latestJobs.some((latestJob) => !jobs.some((job) => job.id === latestJob.id))) {
          const newestJob = latestJobs[latestJobs.length - 1]
          setJobNotice(`New job posted: ${newestJob.role}`)
          if (notificationEnabled && 'Notification' in window && Notification.permission === 'granted') {
            new Notification('New job posted on Jobtown', { body: `${newestJob.role} at ${newestJob.company}` })
          }
          router.refresh()
        }
        firstCheck = false
      } catch {
        return
      }
    }
    const interval = window.setInterval(checkForNewJobs, 30000)
    return () => window.clearInterval(interval)
  }, [jobs, jobsUnavailable, notificationEnabled, router])

  async function enableNotifications() {
    if (!('Notification' in window)) {
      setJobNotice('This browser does not support job notifications.')
      return
    }
    const permission = await Notification.requestPermission()
    setNotificationEnabled(permission === 'granted')
    setJobNotice(permission === 'granted' ? 'You will be notified when a new job is posted.' : 'Notifications remain disabled.')
  }
  const updateForm = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }))

  async function addJob(event: React.FormEvent) {
    event.preventDefault()
    const response = await fetch('/api/jobs', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
    if (!response.ok) return
    setForm({ company: '', role: '', location: '', details: '', applyUrl: '' })
    setShowAdd(false)
    window.alert('Job posted')
    router.refresh()
  }

  return <main id="top" className="min-h-screen overflow-x-hidden bg-background text-foreground">{jobNotice && <div role="status" className="fixed right-4 top-4 z-30 max-w-sm rounded-2xl border border-border bg-card px-4 py-3 text-sm font-medium text-primary shadow-xl">{jobNotice}<button type="button" onClick={() => setJobNotice(null)} className="ml-3 underline underline-offset-4">Dismiss</button></div>}
    <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6 lg:px-10"><Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-[-0.04em]"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/grok_1793201548180-BaYFFVXhFZbiUC3pLOnMuBwZ9iV971.jpg" alt="Jobtown logo" className="size-9 rounded-lg object-cover" />Jobtown</Link><div className="relative"><button onClick={() => setShowMenu(!showMenu)} className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-sm font-medium shadow-sm" aria-expanded={showMenu}><UserRound className="size-4" />{signedIn ? 'Admin profile' : 'Sign in'}<ChevronDown className="size-4" /></button>{showMenu && <div className="absolute right-0 z-10 mt-2 w-52 rounded-2xl border border-border bg-card p-2 shadow-xl">{signedIn ? <><button onClick={() => { authClient.signOut(); setShowMenu(false) }} className="w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-secondary">Sign out</button><span className="block break-all px-3 py-2 text-xs text-muted-foreground">{session?.user.email}</span></> : <Link href="/admin/sign-in" className="block rounded-xl px-3 py-2 text-left text-sm underline underline-offset-4 hover:bg-secondary">Sign in as admin</Link>}</div>}</div></header>
    <p className="mx-auto max-w-6xl px-4 text-sm font-medium text-muted-foreground sm:px-6 lg:px-10">This is an Affiliate Market</p><section className="mx-auto max-w-6xl px-4 pb-12 pt-12 sm:px-6 lg:px-10 lg:pt-20"><div className="max-w-3xl"><p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Find your next chapter</p><h1 className="text-4xl font-semibold leading-[0.98] tracking-[-0.065em] sm:text-7xl">No Signups, No Resume/CV Uploads Just <span className="text-accent">search and apply.</span></h1><p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">Providing you with early opportunities for Remote-Jobs both local and international, Trainings, and AI tools that actually save your time.</p></div><div className="mt-10 flex max-w-xl items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-sm"><Search className="size-5 text-muted-foreground" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search jobs by title" className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground" /></div></section>
    <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-10"><div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><h2 className="text-xl font-semibold tracking-tight">Open roles</h2><p className="mt-1 text-sm text-muted-foreground">{jobsUnavailable ? 'Listings are temporarily unavailable' : `${filteredJobs.length} opportunities waiting for you`}</p></div><div className="flex flex-wrap items-center gap-3"><button type="button" onClick={enableNotifications} className="rounded-full border border-border bg-card px-3 py-2 text-xs font-semibold text-primary hover:bg-secondary">{notificationEnabled ? 'Notifications on' : 'Notify me of new jobs'}</button><Link href="/ai-marketplace" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-xs font-semibold text-foreground hover:bg-secondary">AI Marketplace<span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-bold uppercase text-accent">New</span></Link><span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">Curated weekly</span></div></div>{filteredJobs.length === 0 ? <div role="status" className="rounded-3xl border border-dashed border-border bg-card p-10 text-center text-sm text-muted-foreground">{jobsUnavailable ? <><p>Job listings are temporarily unavailable because the database service is limiting requests. No job data has been changed.</p><button type="button" onClick={() => router.refresh()} className="mt-4 rounded-full border border-border bg-background px-4 py-2 font-semibold text-foreground hover:bg-secondary">Retry loading listings</button></> : 'No roles match your search yet.'}</div> : <div className="grid gap-4 md:grid-cols-2">{filteredJobs.map((job) => <article key={job.id} className="flex min-w-0 flex-col justify-between rounded-3xl border border-border bg-card p-5 transition hover:-translate-y-1 hover:shadow-lg sm:p-6"><div className="min-w-0"><div className="mb-7 flex items-start justify-between gap-3"><div className="grid size-11 shrink-0 place-items-center rounded-2xl bg-secondary text-secondary-foreground"><BriefcaseBusiness className="size-5" /></div><span className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground"><Clock3 className="size-3" />{job.posted}</span></div><h3 className="break-words text-xl font-semibold tracking-tight">{job.role}</h3><p className="mt-2 break-words text-sm font-medium text-accent">{job.company}</p><p className="mt-3 flex items-start gap-1.5 break-words text-sm text-muted-foreground"><MapPin className="mt-0.5 size-4 shrink-0" />{job.location}</p></div><div className="mt-8 flex flex-wrap items-center justify-between gap-3"><p className="line-clamp-2 min-w-0 flex-1 text-sm leading-6 text-muted-foreground">{job.details}</p><Link href={`/jobs/${job.id}`} className="shrink-0 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground underline decoration-2 underline-offset-4">View role</Link></div></article>)}</div>}</section>
    {signedIn && <button onClick={() => setShowAdd(true)} className="fixed bottom-7 left-5 grid size-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-xl transition hover:scale-105 sm:left-7" aria-label="Add a job"><Plus className="size-6" /></button>}
    <footer className="border-t border-border bg-secondary/50"><div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-10"><div><p className="font-semibold tracking-tight">Jobtown</p><p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">Better work, found thoughtfully.</p></div><div><h2 className="text-sm font-semibold">Partnership / Contacts</h2><nav aria-label="Partnership and contacts" className="mt-3 flex flex-col items-start gap-3 text-sm"><a href="mailto:jobtownn@gmail.com" className="inline-flex items-center gap-2 text-foreground underline underline-offset-4 hover:text-primary"><Send className="size-4" />Contact us</a><a href="https://www.linkedin.com/groups/40606322" target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4 hover:text-primary">LinkedIn Page</a><a href="#top" className="text-foreground underline underline-offset-4 hover:text-primary">About us</a></nav></div><div><h2 className="text-sm font-semibold">Follow Jobtown</h2><nav aria-label="Social media" className="mt-3 flex flex-col items-start gap-3 text-sm"><a href="https://www.facebook.com/profile.php?id=61562511866613" target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4 hover:text-primary">Facebook</a><a href="https://x.com/JobTown_" target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4 hover:text-primary">X (Twitter)</a><a href="https://www.instagram.com/jobtownn?cplk=enA2d2d3Z2Q4eWF1" target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4 hover:text-primary">Instagram</a></nav></div><div><h2 className="text-sm font-semibold">Explore</h2><Link href="/ai-marketplace" className="mt-3 inline-block text-sm text-foreground underline underline-offset-4 hover:text-primary">AI Marketplace</Link></div></div></footer>
    {showAdd && <div className="fixed inset-0 z-20 grid place-items-center overflow-y-auto bg-foreground/40 p-4 sm:p-6"><form onSubmit={addJob} className="my-6 w-full max-w-lg rounded-3xl bg-card p-6 shadow-2xl sm:p-7"><div className="mb-6 flex items-center justify-between"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Admin only</p><h2 className="mt-1 text-2xl font-semibold tracking-tight">Post a new role</h2></div><button type="button" onClick={() => setShowAdd(false)} aria-label="Close"><X className="size-5" /></button></div><div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-medium">Company name<input required value={form.company} onChange={(e) => updateForm('company', e.target.value)} className="mt-2 w-full rounded-xl border border-border px-3 py-3 outline-none focus:border-primary" /></label><label className="text-sm font-medium">Role<input required value={form.role} onChange={(e) => updateForm('role', e.target.value)} className="mt-2 w-full rounded-xl border border-border px-3 py-3 outline-none focus:border-primary" /></label><label className="text-sm font-medium sm:col-span-2">Location<input required value={form.location} onChange={(e) => updateForm('location', e.target.value)} className="mt-2 w-full rounded-xl border border-border px-3 py-3 outline-none focus:border-primary" /></label><label className="text-sm font-medium sm:col-span-2">Apply link <span className="font-normal text-muted-foreground">(optional)</span><input type="url" value={form.applyUrl} onChange={(e) => updateForm('applyUrl', e.target.value)} placeholder="https://example.com/apply" className="mt-2 w-full rounded-xl border border-border px-3 py-3 outline-none focus:border-primary" /></label><label className="text-sm font-medium sm:col-span-2">Details<textarea maxLength={3000} value={form.details} onChange={(e) => updateForm('details', e.target.value)} className="mt-2 min-h-40 w-full resize-y rounded-xl border border-border px-3 py-3 outline-none focus:border-primary" placeholder="Share the role, responsibilities, and what makes the opportunity special." /><span className="mt-1 block text-xs font-normal text-muted-foreground">{form.details.length.toLocaleString()} / 3,000 characters</span></label></div><button className="mt-6 w-full rounded-xl bg-primary px-4 py-3 font-semibold text-primary-foreground hover:opacity-90">Post job</button></form></div>}

  </main>
}
