'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ExternalLink, Plus, Sparkles, X } from 'lucide-react'
import { authClient } from '@/lib/auth-client'

type ListingForm = {
  logo: string
  name: string
  title: string
  link: string
}

const emptyForm: ListingForm = { logo: '', name: '', title: '', link: '' }

export default function AiMarketplace() {
  const { data: session } = authClient.useSession()
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<ListingForm>(emptyForm)
  const [notice, setNotice] = useState('')

  function updateForm(field: keyof ListingForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function submitListing(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice('Publishing is temporarily unavailable while marketplace storage is being restored.')
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6 lg:px-10">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/grok_1793201548180-BaYFFVXhFZbiUC3pLOnMuBwZ9iV971.jpg" alt="Jobtown logo" className="size-9 rounded-lg object-cover" />
          Jobtown
        </Link>
        <Link href="/" className="flex items-center gap-2 text-sm font-medium text-muted-foreground underline underline-offset-4">
          <ArrowLeft className="size-4" /> Back to jobs
        </Link>
      </header>

      <section className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 lg:px-10 lg:pt-14">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">Curated tools for better work</p>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-semibold tracking-[-0.06em] text-balance sm:text-6xl">AI Marketplace</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">Discover useful AI tools selected to help you work smarter. Purchases take you directly to each partner&apos;s website.</p>
          </div>
          {session?.user && (
            <button type="button" onClick={() => { setShowForm(true); setNotice('') }} className="fixed bottom-6 right-5 z-10 grid size-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg transition hover:scale-105 sm:right-8" aria-label="Add an AI marketplace listing">
              <Plus className="size-6" />
            </button>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-10" aria-labelledby="listings-heading">
        <div className="mb-6 flex items-center justify-between gap-4 border-b border-border pb-4">
          <div>
            <h2 id="listings-heading" className="text-xl font-semibold tracking-tight">Featured tools</h2>
            <p className="mt-1 text-sm text-muted-foreground">Partner links are clearly identified before you purchase.</p>
          </div>
          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">Affiliate marketplace</span>
        </div>

        <div className="rounded-3xl border border-dashed border-border bg-card px-6 py-14 text-center sm:px-10">
          <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-secondary text-secondary-foreground"><Sparkles className="size-5" /></div>
          <h3 className="mt-5 text-lg font-semibold">Marketplace listings are not available yet</h3>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-muted-foreground">The catalog will appear here once marketplace storage is available. No sample listings or temporary browser-only data are being shown.</p>
          {notice && <p role="status" className="mx-auto mt-5 max-w-lg text-sm text-destructive">{notice}</p>}
        </div>
      </section>

      <footer className="border-t border-border bg-secondary/50">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
          <p className="text-sm font-medium">Jobtown <span className="font-normal text-muted-foreground">· This is an Affiliate Market</span></p>
          <Link href="/" className="text-sm text-muted-foreground underline underline-offset-4">Return to jobs</Link>
        </div>
      </footer>

      {showForm && session?.user && (
        <div className="fixed inset-0 z-20 grid place-items-center overflow-y-auto bg-foreground/40 p-4">
          <form onSubmit={submitListing} className="my-6 w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-2xl sm:p-8">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Admin only</p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight">Add a marketplace tool</h2>
              </div>
              <button type="button" onClick={() => setShowForm(false)} aria-label="Close form" className="rounded-full p-2 text-muted-foreground hover:bg-secondary"><X className="size-5" /></button>
            </div>
            <div className="grid gap-4">
              <label className="text-sm font-medium">Logo URL <span className="font-normal text-muted-foreground">(optional)</span>
                <div className="mt-2 flex items-center gap-3 rounded-xl border border-border bg-background p-3">
                  {form.logo ? <img src={form.logo} alt="Logo preview" className="size-12 rounded-lg object-cover" /> : <div className="grid size-12 place-items-center rounded-lg bg-secondary text-xs text-muted-foreground">Logo</div>}
                  <input type="url" value={form.logo} onChange={(event) => updateForm('logo', event.target.value)} placeholder="https://example.com/logo.png" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
                </div>
              </label>
              <label className="text-sm font-medium">Name
                <input required maxLength={120} value={form.name} onChange={(event) => updateForm('name', event.target.value)} className="mt-2 w-full rounded-xl border border-border bg-background px-3 py-3 outline-none focus:border-primary" />
              </label>
              <label className="text-sm font-medium">Short title
                <textarea required maxLength={1000} rows={4} value={form.title} onChange={(event) => updateForm('title', event.target.value)} className="mt-2 w-full resize-y rounded-xl border border-border bg-background px-3 py-3 leading-6 outline-none focus:border-primary" />
                <span className="mt-1 block text-xs font-normal text-muted-foreground">{form.title.length} / 1,000 characters</span>
              </label>
              <label className="text-sm font-medium">Link
                <input required type="url" value={form.link} onChange={(event) => updateForm('link', event.target.value)} placeholder="https://example.com" className="mt-2 w-full rounded-xl border border-border bg-background px-3 py-3 outline-none focus:border-primary" />
              </label>
            </div>
            <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-semibold text-primary-foreground hover:opacity-90">
              <ExternalLink className="size-4" /> Save listing
            </button>
            {notice && <p role="status" className="mt-3 text-center text-sm text-destructive">{notice}</p>}
            <p className="mt-3 text-center text-xs leading-5 text-muted-foreground">Saving is paused until persistent marketplace storage is restored.</p>
          </form>
        </div>
      )}
    </main>
  )
}
