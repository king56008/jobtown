import Link from 'next/link'
import { ArrowLeft, BriefcaseBusiness, MapPin } from 'lucide-react'

const jobs = [
  { id: '1', role: 'Senior Product Designer', company: 'Northstar Labs', location: 'New York, NY · Hybrid', details: 'Lead product design across a thoughtful, fast-moving team building tools for modern operators. You will partner closely with product, engineering, and customer teams to turn complex workflows into clear, useful experiences. The ideal candidate brings strong product thinking, excellent communication, and a portfolio that shows thoughtful systems work.' },
  { id: '2', role: 'Frontend Engineer', company: 'Mosaic Health', location: 'Remote · US', details: 'Build accessible, performant experiences with a team that cares about craft and customer outcomes. You will shape the frontend architecture, collaborate with designers and backend engineers, and help establish patterns that make the product easier to use and maintain. Experience with React, TypeScript, and modern testing practices is a plus.' },
  { id: '3', role: 'Community Manager', company: 'Common Ground', location: 'Austin, TX · On-site', details: 'Shape an ambitious community program and help people find meaningful work together. This role combines thoughtful programming, clear communication, and hands-on relationship building. You will create welcoming experiences, learn from members, and build partnerships that help the community thrive.' },
  { id: '4', role: 'Operations Lead', company: 'Daybreak Coffee', location: 'Chicago, IL · Hybrid', details: 'Own the systems and rituals that help a beloved growing brand do its best work. You will improve day-to-day operations, support a growing team, and make sure the details behind every customer experience are cared for. We are looking for an organized, practical leader who enjoys making good systems better.' },
]

export default async function JobDetailsPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ role?: string; company?: string; location?: string; details?: string }> }) {
  const { id } = await params
  const query = await searchParams
  const job = jobs.find((item) => item.id === id) ?? (query.role && query.company && query.location && query.details ? {
    id,
    role: query.role,
    company: query.company,
    location: query.location,
    details: query.details,
  } : undefined)

  if (!job) {
    return <main className="grid min-h-screen place-items-center bg-[#f7f7f4] p-6 text-[#1f2824]"><div className="text-center"><h1 className="text-3xl font-semibold">Role not found</h1><Link href="/" className="mt-5 inline-flex rounded-full bg-[#194d3b] px-5 py-3 text-sm font-semibold text-white">Back to jobs</Link></div></main>
  }

  return <main className="min-h-screen bg-[#f7f7f4] text-[#1f2824]"><header className="mx-auto flex max-w-4xl items-center justify-between px-6 py-6"><Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-[-0.04em]"><span className="grid size-8 place-items-center rounded-lg bg-[#194d3b] text-sm text-white">J</span>Jobtown</Link><Link href="/" className="flex items-center gap-2 text-sm font-medium text-[#53645a]"><ArrowLeft className="size-4" />All jobs</Link></header><article className="mx-auto max-w-4xl px-6 pb-24 pt-12"><div className="rounded-3xl border border-[#dfe4dd] bg-white p-7 shadow-sm sm:p-12"><div className="grid size-14 place-items-center rounded-2xl bg-[#edf2ec] text-[#315e4c]"><BriefcaseBusiness className="size-6" /></div><p className="mt-8 text-sm font-semibold text-[#aa6840]">{job.company}</p><h1 className="mt-2 text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">{job.role}</h1><p className="mt-5 flex items-center gap-2 text-sm text-[#748078]"><MapPin className="size-4" />{job.location}</p><div className="my-10 h-px bg-[#e7ebe5]" /><h2 className="text-lg font-semibold">About the role</h2><p className="mt-4 max-w-2xl text-base leading-8 text-[#66716b]">{job.details}</p></div></article></main>
}
