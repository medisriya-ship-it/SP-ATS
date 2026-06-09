"use client";

import {
  BarChart3,
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  FileText,
  Filter,
  LayoutDashboard,
  LockKeyhole,
  MailPlus,
  Search,
  Settings,
  Sparkles,
  UserCheck,
  Users
} from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { candidates, interviews, jobs, metrics, navItems, offers, pipeline, recruiterPerformance, reportCards, roles, settings, submissions } from "@/lib/data";
import { cn } from "@/lib/utils";

const navIcons = [LayoutDashboard, BriefcaseBusiness, Users, Sparkles, ClipboardList, CalendarDays, FileText, CheckCircle2, UserCheck, BarChart3, Settings];
const colors = ["#0B7A5A", "#2563EB", "#B7791F", "#DB5A42"];

function Pill({ children, tone = "default" }: { children: React.ReactNode; tone?: "default" | "green" | "blue" | "gold" | "red" }) {
  const tones = {
    default: "bg-white text-slate-700 ring-slate-200",
    green: "bg-park-mint text-park-green ring-green-200",
    blue: "bg-blue-50 text-park-blue ring-blue-200",
    gold: "bg-amber-50 text-park-gold ring-amber-200",
    red: "bg-red-50 text-park-coral ring-red-200"
  };
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1", tones[tone])}>{children}</span>;
}

function Section({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-ink">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function Toolbar() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <label className="relative block w-full min-w-64 flex-1 sm:w-80">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input className="h-10 w-full rounded-md border-slate-200 bg-white pl-9 text-sm shadow-sm focus:border-park-green focus:ring-park-green" placeholder="Search jobs, candidates, clients" />
      </label>
      <button className="inline-flex h-10 items-center gap-2 rounded-md border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50">
        <Filter className="h-4 w-4" />
        Filters
      </button>
      <button className="inline-flex h-10 items-center gap-2 rounded-md bg-park-green px-3 text-sm font-semibold text-white shadow-sm hover:bg-green-800">
        <Sparkles className="h-4 w-4" />
        AI Assist
      </button>
    </div>
  );
}

function MetricGrid() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <article key={metric.label} className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{metric.label}</p>
          <div className="mt-2 flex items-end justify-between gap-3">
            <strong className="text-2xl font-semibold text-ink">{metric.value}</strong>
            <span className="text-xs text-slate-500">{metric.delta}</span>
          </div>
        </article>
      ))}
    </div>
  );
}

function JobsTable() {
  return (
    <div className="overflow-x-auto scrollbar-thin">
      <table className="min-w-[980px] w-full text-left text-sm">
        <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
          <tr>
            {["Job", "Type", "Skills", "Experience", "Salary/Rate", "Location", "Priority", "Aging", "Approval"].map((head) => (
              <th key={head} className="px-3 py-3 font-semibold">{head}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {jobs.map((job) => (
            <tr key={job.id} className="hover:bg-slate-50">
              <td className="px-3 py-3">
                <div className="font-semibold text-ink">{job.title}</div>
                <div className="text-xs text-slate-500">{job.id} - {job.client} - {job.openings} openings</div>
              </td>
              <td className="px-3 py-3"><Pill tone={job.type === "Internal" ? "blue" : "default"}>{job.type}</Pill></td>
              <td className="px-3 py-3">
                <div className="flex max-w-64 flex-wrap gap-1">{job.skills.map((skill) => <Pill key={skill}>{skill}</Pill>)}</div>
              </td>
              <td className="px-3 py-3 text-slate-600">{job.experience}</td>
              <td className="px-3 py-3 text-slate-600">{job.salary}</td>
              <td className="px-3 py-3 text-slate-600">{job.location}</td>
              <td className="px-3 py-3"><Pill tone={job.priority === "Critical" ? "red" : job.priority === "High" ? "gold" : "green"}>{job.priority}</Pill></td>
              <td className="px-3 py-3 text-slate-600">{job.aging} days</td>
              <td className="px-3 py-3 text-slate-600">{job.approval}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CandidateTable() {
  return (
    <div className="overflow-x-auto scrollbar-thin">
      <table className="min-w-[900px] w-full text-left text-sm">
        <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
          <tr>{["Candidate", "Match", "Stage", "Skills", "Authorization", "Expected", "Availability", "Source"].map((head) => <th key={head} className="px-3 py-3 font-semibold">{head}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {candidates.map((candidate) => (
            <tr key={candidate.name} className="hover:bg-slate-50">
              <td className="px-3 py-3">
                <div className="font-semibold text-ink">{candidate.name}</div>
                <div className="text-xs text-slate-500">{candidate.role} - {candidate.recruiter}</div>
              </td>
              <td className="px-3 py-3">
                <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-park-green" style={{ width: `${candidate.match}%` }} />
                </div>
                <span className="text-xs font-medium text-slate-600">{candidate.match}%</span>
              </td>
              <td className="px-3 py-3"><Pill tone="blue">{candidate.stage}</Pill></td>
              <td className="px-3 py-3"><div className="flex max-w-64 flex-wrap gap-1">{candidate.skills.map((skill) => <Pill key={skill}>{skill}</Pill>)}</div></td>
              <td className="px-3 py-3 text-slate-600">{candidate.auth}</td>
              <td className="px-3 py-3 text-slate-600">{candidate.expected}</td>
              <td className="px-3 py-3 text-slate-600">{candidate.availability}</td>
              <td className="px-3 py-3 text-slate-600">{candidate.source}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PipelineBoard() {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
      {pipeline.map((column) => (
        <div key={column.stage} className="w-60 shrink-0 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-ink">{column.stage}</h3>
            <Pill>{column.count}</Pill>
          </div>
          <div className="space-y-2">
            {column.cards.map((card, index) => (
              <div key={card} className="rounded-md border border-slate-200 bg-white p-3 text-sm shadow-sm">
                <div className="font-medium text-ink">{card}</div>
                <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                  <span>AI fit ready</span>
                  <span>{70 + ((column.stage.length + card.length + index) % 24)}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function AiMatching() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink">
          <Sparkles className="h-4 w-4 text-park-green" />
          Candidate to job ranking
        </div>
        <div className="space-y-3">
          {candidates.slice(0, 3).map((candidate) => (
            <div key={candidate.name} className="rounded-md bg-white p-3 ring-1 ring-slate-200">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="font-medium text-ink">{candidate.name}</div>
                  <p className="text-xs text-slate-500">Missing skills: {candidate.match > 85 ? "None critical" : "React depth, client domain"}</p>
                </div>
                <Pill tone={candidate.match > 85 ? "green" : "gold"}>{candidate.match}% match</Pill>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <h3 className="mb-2 text-sm font-semibold text-ink">AI fit summary</h3>
        <p className="text-sm leading-6 text-slate-600">
          Ananya Rao ranks first for SP-JD-1048 with direct overlap in React, Node.js, PostgreSQL, and AWS. Vikram needs frontend validation before client submission. Fatima is best aligned to Workday implementation roles.
        </p>
        <button className="mt-4 inline-flex items-center gap-2 rounded-md bg-ink px-3 py-2 text-sm font-semibold text-white">
          <MailPlus className="h-4 w-4" />
          Generate outreach
        </button>
      </div>
    </div>
  );
}

function Reports() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={recruiterPerformance}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="submitted" fill="#2563EB" radius={[4, 4, 0, 0]} />
            <Bar dataKey="selected" fill="#0B7A5A" radius={[4, 4, 0, 0]} />
            <Bar dataKey="joined" fill="#B7791F" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
        {reportCards.map(([label, value, note]) => (
          <div key={label} className="rounded-md border border-slate-200 p-3">
            <div className="text-xs text-slate-500">{label}</div>
            <div className="mt-1 flex items-center justify-between">
              <strong className="text-lg text-ink">{value}</strong>
              <span className="text-xs text-slate-500">{note}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-72 border-r border-slate-200 bg-white/95 p-4 backdrop-blur lg:block">
        <div className="mb-7 flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-park-green text-sm font-bold text-white">SP</div>
          <div>
            <div className="text-sm font-semibold text-ink">SprintPark Recruit</div>
            <div className="text-xs text-slate-500">OneOps Platform - ATS</div>
          </div>
        </div>
        <nav className="space-y-1">
          {navItems.map((item, index) => {
            const Icon = navIcons[index];
            return (
              <a key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`} className={cn("flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium", index === 0 ? "bg-park-mint text-park-green" : "text-slate-600 hover:bg-slate-50 hover:text-ink")}>
                <Icon className="h-4 w-4" />
                {item}
              </a>
            );
          })}
        </nav>
        <div className="absolute bottom-4 left-4 right-4 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-ink"><LockKeyhole className="h-4 w-4" /> RBAC active</div>
          <p className="mt-1 text-xs leading-5 text-slate-500">Views adapt for recruiter, manager, finance, client, interview panel, and candidate roles.</p>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-paper/85 px-4 py-3 backdrop-blur md:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-park-green">SprintPark OneOps Platform</p>
              <h1 className="text-xl font-semibold text-ink sm:text-2xl">Recruitment operating system</h1>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <select className="h-10 rounded-md border-slate-200 bg-white text-sm shadow-sm">
                {roles.map((role) => <option key={role}>{role}</option>)}
              </select>
              <button className="grid h-10 w-10 place-items-center rounded-md border border-slate-200 bg-white shadow-sm"><Bell className="h-4 w-4" /></button>
              <button className="inline-flex h-10 items-center gap-2 rounded-md bg-ink px-3 text-sm font-semibold text-white">
                Super Admin
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="mt-3"><Toolbar /></div>
        </header>

        <div className="space-y-5 p-4 md:p-6">
          <MetricGrid />

          <Section title="Role-based login" action={<Pill tone="green">Demo password: SprintPark@123</Pill>}>
            <div className="grid gap-3 md:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink">
                  <LockKeyhole className="h-4 w-4 text-park-green" />
                  Access console
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input className="h-10 rounded-md border-slate-200 text-sm shadow-sm" value="superadmin@sprintpark.com" readOnly />
                  <input className="h-10 rounded-md border-slate-200 text-sm shadow-sm" value="SprintPark@123" readOnly type="password" />
                </div>
                <button className="mt-3 inline-flex h-10 items-center gap-2 rounded-md bg-park-green px-3 text-sm font-semibold text-white">
                  <LockKeyhole className="h-4 w-4" />
                  Sign in
                </button>
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                {roles.map((role) => (
                  <div key={role} className="rounded-md border border-slate-200 bg-white p-3 text-sm">
                    <div className="font-medium text-ink">{role}</div>
                    <p className="mt-1 text-xs text-slate-500">Scoped dashboards, approvals, and module permissions.</p>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          <div className="grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
            <Section title="Recruiter performance" action={<Pill tone="green">Live analytics</Pill>}>
              <Reports />
            </Section>
            <Section title="Approval queue" action={<Pill tone="gold">11 pending</Pill>}>
              <div className="space-y-3">
                {jobs.filter((job) => job.approval !== "Approved").map((job) => (
                  <div key={job.id} className="rounded-md border border-slate-200 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="font-medium text-ink">{job.title}</div>
                      <Pill tone="gold">{job.approval}</Pill>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">{job.client} - {job.openings} openings - {job.aging} days old</p>
                  </div>
                ))}
              </div>
            </Section>
          </div>

          <Section title="Job requisitions" action={<button className="rounded-md bg-park-green px-3 py-2 text-sm font-semibold text-white">Create job</button>}>
            <JobsTable />
          </Section>

          <Section title="Candidate profiles and resume intelligence" action={<button className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700">Upload resume</button>}>
            <CandidateTable />
          </Section>

          <Section title="AI candidate matching" action={<Pill tone="blue">Ranking - missing skills - summaries</Pill>}>
            <AiMatching />
          </Section>

          <Section title="Recruitment pipeline">
            <PipelineBoard />
          </Section>

          <div className="grid gap-5 xl:grid-cols-2">
            <Section title="Interview management" action={<button className="rounded-md bg-ink px-3 py-2 text-sm font-semibold text-white">Schedule</button>}>
              <div className="space-y-3">
                {interviews.map((interview) => (
                  <div key={`${interview.candidate}-${interview.time}`} className="rounded-md border border-slate-200 p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="font-medium text-ink">{interview.candidate}</div>
                      <Pill tone="blue">{interview.time}</Pill>
                    </div>
                    <p className="mt-1 text-sm text-slate-600">{interview.job}</p>
                    <p className="mt-1 text-xs text-slate-500">{interview.panel} - {interview.mode} - {interview.score} - {interview.recommendation}</p>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Client submissions" action={<Pill tone="red">Duplicate prevention enabled</Pill>}>
              <div className="space-y-3">
                {submissions.map((submission) => (
                  <div key={`${submission.candidate}-${submission.client}`} className="rounded-md border border-slate-200 p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="font-medium text-ink">{submission.candidate}</div>
                      <Pill tone="green">{submission.status}</Pill>
                    </div>
                    <p className="mt-1 text-sm text-slate-600">{submission.client} - {submission.job}</p>
                    <p className="mt-1 text-xs text-slate-500">{submission.rate} - aging {submission.aging} - {submission.feedback}</p>
                  </div>
                ))}
              </div>
            </Section>
          </div>

          <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
            <Section title="Offer management" action={<button className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700">Generate letter</button>}>
              <div className="space-y-3">
                {offers.map((offer) => (
                  <div key={offer.candidate} className="rounded-md border border-slate-200 p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="font-medium text-ink">{offer.candidate}</div>
                      <Pill tone={offer.status === "Accepted" ? "green" : offer.status === "Released" ? "blue" : "gold"}>{offer.status}</Pill>
                    </div>
                    <p className="mt-1 text-sm text-slate-600">{offer.job}</p>
                    <p className="mt-1 text-xs text-slate-500">{offer.amount} - joining {offer.joining} - owner {offer.owner}</p>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Onboarding handoff">
              <div className="grid gap-3 sm:grid-cols-2">
                {["Convert candidate to employee", "Push data to HRMS", "Trigger document checklist", "Trigger background verification", "Trigger asset/access request", "Assign reporting manager"].map((item, index) => (
                  <div key={item} className="rounded-md border border-slate-200 bg-slate-50 p-3">
                    <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                      <CheckCircle2 className={cn("h-4 w-4", index < 2 ? "text-park-green" : "text-slate-400")} />
                      {item}
                    </div>
                    <p className="mt-1 text-xs text-slate-500">{index < 2 ? "Ready after offer acceptance" : "Queued through OneOps workflow"}</p>
                  </div>
                ))}
              </div>
            </Section>
          </div>

          <Section title="Settings and platform controls">
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {settings.map((item) => (
                <button key={item} className="flex items-center justify-between rounded-md border border-slate-200 bg-white p-3 text-left text-sm font-medium text-ink hover:border-park-green hover:bg-park-mint">
                  {item}
                  <ChevronDown className="h-4 w-4 rotate-[-90deg] text-slate-400" />
                </button>
              ))}
            </div>
          </Section>

          <Section title="Lifecycle mix">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pipeline.slice(0, 4)} dataKey="count" nameKey="stage" innerRadius={55} outerRadius={90} paddingAngle={4}>
                    {pipeline.slice(0, 4).map((entry, index) => <Cell key={entry.stage} fill={colors[index % colors.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Section>
        </div>
      </div>
    </main>
  );
}
