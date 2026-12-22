'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Eye, EyeOff } from 'lucide-react'
import { authClient } from '@/lib/auth-client'

export default function AdminSignUpPage() {
  const router = useRouter()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  async function submit(event: React.FormEvent) {
    event.preventDefault(); setError(''); setPending(true)
    const result = await authClient.signUp.email(form)
    setPending(false)
    if (result.error) { setError('Admin Access: only the first account can be created.'); return }
    router.push('/')
    router.refresh()
  }

  return <main className="grid min-h-screen place-items-center bg-background px-6 text-foreground"><form onSubmit={submit} className="w-full max-w-md rounded-3xl border border-border bg-card p-8 shadow-sm"><Link href="/" className="text-sm font-medium text-muted-foreground">← Back to Jobtown</Link><p className="mt-10 text-xs font-semibold uppercase tracking-[0.18em] text-accent">Admin access</p><h1 className="mt-2 text-4xl font-semibold tracking-[-0.05em]">Create your account</h1><p className="mt-3 text-sm leading-6 text-muted-foreground">Use a strong password of at least 12 characters. Your session expires after one hour.</p><div className="mt-8 grid gap-4"><label className="text-sm font-medium">Full name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-2 w-full rounded-xl border border-border px-3 py-3 outline-none focus:border-primary" /></label><label className="text-sm font-medium">Email<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-2 w-full rounded-xl border border-border px-3 py-3 outline-none focus:border-primary" /></label><label className="text-sm font-medium">Password<div className="relative mt-2"><input required minLength={12} type={showPassword ? 'text' : 'password'} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full rounded-xl border border-border px-3 py-3 pr-11 outline-none focus:border-primary" /><button type="button" onClick={() => setShowPassword((visible) => !visible)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button></div></label></div>{error && <p role="alert" className="mt-4 text-sm text-destructive">{error}</p>}<button disabled={pending} className="mt-6 w-full rounded-xl bg-primary px-4 py-3 font-semibold text-primary-foreground disabled:opacity-60">{pending ? 'Creating account…' : 'Create admin account'}</button><p className="mt-5 text-center text-sm text-muted-foreground">Already registered? <Link href="/admin/sign-in" className="font-semibold text-primary">Sign in</Link></p></form></main>
}
