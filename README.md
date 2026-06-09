# SprintPark Recruit | ATS

SprintPark Recruit is an AI-powered recruitment operating system inside the SprintPark OneOps Platform. It covers requisition intake, approvals, sourcing, resume parsing, matching, pipeline movement, client submissions, interviews, offers, and onboarding handoff.

## Architecture

- Frontend: Next.js, React, Tailwind CSS, Recharts, lucide icons
- Backend: Node.js, Express, TypeScript
- Database: PostgreSQL with Prisma ORM
- Auth: JWT login with role-based permissions
- AI: Placeholder services for resume parsing, job description generation, candidate matching, and email outreach
- Deployment: Vercel/Netlify-ready frontend and cloud Node API with managed PostgreSQL

## Folder Structure

```text
.
+-- apps
|   +-- api
|   |   +-- src
|   |   |   +-- ai.ts
|   |   |   +-- auth.ts
|   |   |   +-- prisma.ts
|   |   |   +-- rbac.ts
|   |   |   +-- server.ts
|   |   |   +-- types.ts
|   |   +-- package.json
|   |   +-- tsconfig.json
|   +-- web
|       +-- app
|       |   +-- globals.css
|       |   +-- layout.tsx
|       |   +-- page.tsx
|       +-- lib
|       |   +-- data.ts
|       |   +-- utils.ts
|       +-- package.json
|       +-- tailwind.config.ts
+-- prisma
|   +-- schema.prisma
|   +-- seed.ts
+-- .env.example
+-- DEPLOYMENT.md
+-- package.json
+-- README.md
```

## Modules Included

- Role-based login for Super Admin, HR Admin, Recruitment Manager, Recruiter, Hiring Manager, Interview Panel, Finance, Client User, and Candidate
- Main dashboard with jobs, positions, candidates, interviews, offers, joiners, recruiter performance, job aging, and approvals
- Job requisitions with client/vendor/internal type, skills, experience, salary/rate, location, priority, approval workflow, hold, close, and AI JD generation
- Candidate profiles with resume upload placeholder, parsing, skills extraction, visa/work authorization, salary/rate expectations, availability, and source tracking
- AI matching from candidate to job and job to candidates with percentage, missing skills, ranking, and fit summary
- Recruitment pipeline Kanban across New, Screened, Shortlisted, Submitted to Client, Interview Scheduled, Interview Completed, Selected, Offered, Joined, Rejected, and Withdrawn
- Interview scheduling, panel assignment, calendar-ready data, feedback scores, client feedback, and recommendations
- Client submissions with duplicate prevention schema, submission status, feedback, rate negotiation, and aging alerts
- Offer approvals, offer letter placeholder, salary/rate details, joining date, acceptance status, and digital acceptance URL placeholder
- Onboarding handoff checklist for employee conversion, HRMS sync, documents, background verification, asset/access request, and reporting manager assignment
- Reports for recruiter performance, time-to-hire, submission-to-selection ratio, offer acceptance, dropout ratio, job aging, and source performance
- Settings for roles, pipeline stages, email templates, clients, vendors, skills master, and approval rules

## Quick Start

```bash
npm install
cp .env.example .env
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

Frontend: `http://localhost:3000`

API: `http://localhost:4000`

## Demo Login

Use any seeded user email with password `SprintPark@123`.

Examples:

- `superadmin@sprintpark.com`
- `hradmin@sprintpark.com`
- `manager@sprintpark.com`
- `recruiter@sprintpark.com`
- `client@acme.com`
- `candidate@example.com`

## API Map

- `POST /auth/login`
- `GET /dashboard`
- `GET /jobs`
- `POST /jobs`
- `PATCH /jobs/:id/status`
- `GET /candidates`
- `POST /candidates`
- `POST /ai/parse-resume`
- `POST /ai/generate-jd`
- `POST /ai/match`
- `POST /ai/match-job`
- `POST /ai/generate-email`
- `GET /pipeline`
- `POST /pipeline`
- `GET /interviews`
- `POST /interviews`
- `PATCH /interviews/:id/feedback`
- `GET /submissions`
- `POST /submissions`
- `GET /offers`
- `POST /offers`
- `PATCH /offers/:id/status`
- `POST /onboarding/handoff`
- `GET /reports`
- `GET /settings`

## Authentication Flow

1. User submits email and password to `POST /auth/login`.
2. API validates the password with bcrypt.
3. API signs a JWT containing `id`, `email`, `name`, and `role`.
4. Frontend stores the token and sends it as `Authorization: Bearer <token>`.
5. API middleware verifies the token and checks role permissions before protected routes.

## Role-Based Access

RBAC lives in `apps/api/src/rbac.ts`. Permissions are intentionally granular so modules can be narrowed by role:

- Platform administration
- Job read/write/approval
- Candidate read/write
- Pipeline movement
- Interview read/write
- Offer read/write/approval
- Client portal
- Finance read access
- Settings administration

## AI Placeholder Services

`apps/api/src/ai.ts` is ready to replace with OpenAI, Azure OpenAI, or a private model gateway. Current placeholders return deterministic outputs for:

- Resume parsing
- Skill extraction
- Job description generation
- Candidate/job matching
- Fit summaries

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md).
