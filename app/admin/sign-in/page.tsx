'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { authClient } from '@/lib/auth-client'

export default function AdminSignInPage() {
  const router = useRouter(); const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [error, setError] = useState(''); const [pending, setPending] = useState(false)
  async function submit(event: React.FormEvent) { event.preventDefault(); setError(''); setPending(true); const result = await authClient.signIn.email({ email, password }); setPending(false); if (result.error) { setError('Invalid email or password.'); return } router.push('/'); router.refresh() }
  return <main className="grid min-h-screen place-items-center bg-[#f7f7f4] px-6 text-[#1f2824]"><form onSubmit={submit} className="w-full max-w-md rounded-3xl border border-[#dfe4dd] bg-white p-8 shadow-sm"><Link href="/" className="text-sm font-medium text-[#53645a]">← Back to Jobtown</Link><p className="mt-10 text-xs font-semibold uppercase tracking-[0.18em] text-[#aa6840]">Admin access</p><h1 className="mt-2 text-4xl font-semibold tracking-[-0.05em]">Welcome back</h1><div className="mt-8 grid gap-4"><label className="text-sm font-medium">Email<input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-[#d9ded7] px-3 py-3 outline-none focus:border-[#194d3b]" /></label><label className="text-sm font-medium">Password<input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-[#d9ded7] px-3 py-3 outline-none focus:border-[#194d3b]" /></label></div>{error && <p role="alert" className="mt-4 text-sm text-[#a44936]">{error}</p>}<button disabled={pending} className="mt-6 w-full rounded-xl bg-[#194d3b] px-4 py-3 font-semibold text-white disabled:opacity-60">{pending ? 'Signing in…' : 'Sign in'}</button><p className="mt-5 text-center text-sm text-[#66716b]">Need an account? <Link href="/admin/sign-up" className="font-semibold text-[#194d3b]">Create one</Link></p></form></main>
}
