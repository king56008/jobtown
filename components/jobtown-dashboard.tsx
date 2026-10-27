'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { BriefcaseBusiness, ChevronDown, Clock3, MapPin, Plus, Search, Send, UserRound, X } from 'lucide-react'
import { authClient } from '@/lib/auth-client'

type Job = { id: string | number; role: string; company: string; location: string; details: string; posted: string }

const starterJobs: Job[] = [
  { id: 1, role: 'Senior Product Designer', company: 'Northstar Labs', location: 'New York, NY · Hybrid', details: 'Lead product design across a thoughtful, fast-moving team building tools for modern operators.', posted: '2h ago' },
  { id: 2, role: 'Frontend Engineer', company: 'Mosaic Health', location: 'Remote · US', details: 'Build accessible, performant experiences with a team that cares about craft and customer outcomes.', posted: '5h ago' },
  { id: 3, role: 'Community Manager', company: 'Common Ground', location: 'Austin, TX · On-site', details: 'Shape an ambitious community program and help people find meaningful work together.', posted: '1d ago' },
  { id: 4, role: 'Operations Lead', company: 'Daybreak Coffee', location: 'Chicago, IL · Hybrid', details: 'Own the systems and rituals that help a beloved growing brand do its best work.', posted: '2d ago' },
]

export default function JobtownDashboard() {
  const [jobs, setJobs] = useState(starterJobs)
  const [query, setQuery] = useState('')
  const { data: session } = authClient.useSession()
  const signedIn = Boolean(session?.user)
  const [showMenu, setShowMenu] = useState(false)
  const [showAdd, setShowAdd] = useState(false)
  const [showContact, setShowContact] = useState(false)
  const [contactSent, setContactSent] = useState(false)
  const [form, setForm] = useState({ company: '', role: '', location: '', details: '' })

  const filteredJobs = useMemo(() => jobs.filter((job) => job.role.toLowerCase().includes(query.toLowerCase())), [jobs, query])
  const updateForm = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }))

  function addJob(event: React.FormEvent) {
    event.preventDefault()
    if (!form.company || !form.role || !form.location || !form.details) return
    setJobs((current) => [{ id: Date.now(), ...form, posted: 'just now' }, ...current])
    setForm({ company: '', role: '', location: '', details: '' })
    setShowAdd(false)
    window.alert('Job posted')
  }

  return (
    <main className="min-h-screen bg-[#f7f7f4] text-[#1f2824]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 lg:px-10">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-[-0.04em]"><span className="grid size-8 place-items-center rounded-lg bg-[#194d3b] text-sm text-white">J</span>Jobtown</Link>
        <div className="relative">
          <button onClick={() => setShowMenu(!showMenu)} className="flex items-center gap-2 rounded-full border border-[#d9ded7] bg-white px-4 py-2 text-sm font-medium shadow-sm" aria-expanded={showMenu}><UserRound className="size-4" /> {signedIn ? 'Admin profile' : 'Sign in'} <ChevronDown className="size-4" /></button>
          {showMenu && <div className="absolute right-0 z-10 mt-2 w-48 rounded-2xl border border-[#d9ded7] bg-white p-2 shadow-xl">{signedIn ? <><button onClick={() => { authClient.signOut(); setShowMenu(false) }} className="w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-[#f1f4ef]">Sign out</button><span className="block px-3 py-2 text-xs text-[#7c8880]">{session?.user.email}</span></> : <Link href="/admin/sign-in" onClick={() => setShowMenu(false)} className="block rounded-xl px-3 py-2 text-left text-sm hover:bg-[#f1f4ef]">Sign in as admin</Link>}</div>}
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-14 pt-12 lg:px-10 lg:pt-20"><div className="max-w-2xl"><p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#6d8276]">Find your next chapter</p><h1 className="text-5xl font-semibold leading-[0.98] tracking-[-0.065em] sm:text-7xl">No Signups, No Resume/CV Uploads Just <span className="text-[#aa6840]">search and apply.</span></h1><p className="mt-6 max-w-lg text-lg leading-8 text-[#66716b]">Thoughtful opportunities from teams building what comes next. No noise, just work worth doing.</p></div><div className="mt-10 flex max-w-xl items-center gap-3 rounded-2xl border border-[#d9ded7] bg-white px-4 py-3 shadow-sm"><Search className="size-5 text-[#78867d]" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search jobs by title" className="w-full bg-transparent text-sm outline-none placeholder:text-[#9aa69e]" /></div></section>

      <section className="mx-auto max-w-6xl px-6 pb-24 lg:px-10"><div className="mb-6 flex items-center justify-between"><div><h2 className="text-xl font-semibold tracking-tight">Open roles</h2><p className="mt-1 text-sm text-[#7c8880]">{filteredJobs.length} opportunities waiting for you</p></div><span className="rounded-full bg-[#e5eee6] px-3 py-1 text-xs font-medium text-[#35604d]">Curated weekly</span></div><div className="grid gap-4 md:grid-cols-2">{filteredJobs.map((job) => <article key={job.id} className="group flex min-h-64 flex-col justify-between rounded-3xl border border-[#dfe4dd] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"><div><div className="mb-8 flex items-start justify-between"><div className="grid size-11 place-items-center rounded-2xl bg-[#edf2ec] text-[#315e4c]"><BriefcaseBusiness className="size-5" /></div><span className="flex items-center gap-1 text-xs text-[#859188]"><Clock3 className="size-3" />{job.posted}</span></div><h3 className="text-xl font-semibold tracking-tight">{job.role}</h3><p className="mt-2 text-sm font-medium text-[#aa6840]">{job.company}</p><p className="mt-3 flex items-center gap-1.5 text-sm text-[#748078]"><MapPin className="size-4" />{job.location}</p></div><div className="mt-8 flex items-end justify-between gap-4"><p className="line-clamp-2 text-sm leading-6 text-[#78847c]">{job.details}</p><Link href={`/jobs/${job.id}?role=${encodeURIComponent(job.role)}&company=${encodeURIComponent(job.company)}&location=${encodeURIComponent(job.location)}&details=${encodeURIComponent(job.details)}`} className="shrink-0 rounded-full bg-[#194d3b] px-4 py-2 text-xs font-semibold text-white underline decoration-2 underline-offset-4 transition hover:bg-[#123c2e]">Apply</Link></div></article>)}</div></section>

      {signedIn && <button onClick={() => setShowAdd(true)} className="fixed bottom-7 left-7 grid size-14 place-items-center rounded-full bg-[#194d3b] text-white shadow-xl transition hover:scale-105" aria-label="Add a job"><Plus className="size-6" /></button>}

      <footer className="border-t border-[#dfe4dd] bg-[#edf2ec]"><div className="mx-auto flex max-w-6xl flex-col gap-5 px-6 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-10"><div><p className="font-semibold tracking-tight">Jobtown</p><p className="mt-1 text-sm text-[#748078]">Better work, found thoughtfully.</p></div><div className="flex flex-col gap-3 self-start sm:items-end"><button onClick={() => setShowContact(true)} className="flex items-center gap-2 rounded-full border border-[#bfcfc2] bg-white px-4 py-2 text-sm font-medium hover:bg-[#f7f7f4]"><Send className="size-4" />Contact us</button><a href="mailto:jobtownn@gmail.com" className="text-sm font-medium text-[#194d3b] hover:underline">jobtownn@gmail.com</a></div></div></footer>

      {showAdd && <div className="fixed inset-0 z-20 grid place-items-center bg-[#14271f]/40 p-6"><form onSubmit={addJob} className="w-full max-w-lg rounded-3xl bg-white p-7 shadow-2xl"><div className="mb-6 flex items-center justify-between"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#aa6840]">Admin only</p><h2 className="mt-1 text-2xl font-semibold tracking-tight">Post a new role</h2></div><button type="button" onClick={() => setShowAdd(false)} aria-label="Close"><X className="size-5" /></button></div><div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-medium">Company name<input required value={form.company} onChange={(e) => updateForm('company', e.target.value)} className="mt-2 w-full rounded-xl border border-[#d9ded7] px-3 py-3 outline-none focus:border-[#194d3b]" /></label><label className="text-sm font-medium">Role<input required value={form.role} onChange={(e) => updateForm('role', e.target.value)} className="mt-2 w-full rounded-xl border border-[#d9ded7] px-3 py-3 outline-none focus:border-[#194d3b]" /></label><label className="text-sm font-medium sm:col-span-2">Location<input required value={form.location} onChange={(e) => updateForm('location', e.target.value)} className="mt-2 w-full rounded-xl border border-[#d9ded7] px-3 py-3 outline-none focus:border-[#194d3b]" /></label><label className="text-sm font-medium sm:col-span-2">Details<textarea required minLength={1} maxLength={1000} value={form.details} onChange={(e) => updateForm('details', e.target.value)} className="mt-2 min-h-40 w-full resize-y rounded-xl border border-[#d9ded7] px-3 py-3 outline-none focus:border-[#194d3b]" placeholder="Share the role, responsibilities, and what makes the opportunity special." /><span className="mt-1 block text-xs font-normal text-[#7c8880]">{form.details.length.toLocaleString()} / 1,000 characters</span></label></div><button className="mt-6 w-full rounded-xl bg-[#194d3b] px-4 py-3 font-semibold text-white hover:bg-[#123c2e]">Publish job</button></form></div>}
      {showContact && <div className="fixed inset-0 z-20 grid place-items-center bg-[#14271f]/40 p-6"><form onSubmit={(e) => { e.preventDefault(); setContactSent(true) }} className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl"><div className="mb-6 flex items-center justify-between"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#aa6840]">We&apos;re listening</p><h2 className="mt-1 text-2xl font-semibold">Contact us</h2></div><button type="button" onClick={() => { setShowContact(false); setContactSent(false) }} aria-label="Close"><X className="size-5" /></button></div>{contactSent ? <div className="rounded-2xl bg-[#edf2ec] p-5 text-sm leading-6 text-[#315e4c]">Thanks for reaching out. Email delivery is not connected yet, so this demo has recorded your message locally in the current session.</div> : <div className="grid gap-4"><input required placeholder="Full name" className="rounded-xl border border-[#d9ded7] px-3 py-3 outline-none focus:border-[#194d3b]" /><input required type="email" placeholder="Email address" className="rounded-xl border border-[#d9ded7] px-3 py-3 outline-none focus:border-[#194d3b]" /><textarea required placeholder="How can we help?" className="min-h-32 rounded-xl border border-[#d9ded7] px-3 py-3 outline-none focus:border-[#194d3b]" /><button className="rounded-xl bg-[#194d3b] px-4 py-3 font-semibold text-white hover:bg-[#123c2e]">Send message</button></div>}</form></div>}
    </main>
  )
}
