# Privex Labs — Software & AI Engineering Company Business Platform

A complete commercial ecosystem for a software engineering and AI solutions company serving Nigerian, African, and international clients.

## What This Is

Not a conventional agency website. This is a full business platform that lets the company:

- Present all technology services professionally with detailed explanations
- Display transparent, configurable pricing (one-time + recurring + usage-based + 12/36-month TCO)
- Let visitors configure their own projects and generate preliminary estimates
- Generate project enquiries and proposals (PDF export, versioning)
- Manage clients and projects internally (CRM, project management, finance)
- Manage hosting, infrastructure, software maintenance, and security
- Track recurring revenue, expenses, and profitability
- Manage referral partners and white-label arrangements
- Develop and commercialize proprietary SaaS products

## Repository Structure

```
/docs                          # Planning & specification documents
  /business                    # Business model, revenue model, target markets, partnership model
  /research                    # Market research, competitor benchmark, infrastructure cost benchmark, pricing assumptions
  /catalogue                   # Master service catalogue + 6 category service docs
  /pricing                     # Pricing methodology + 6 pricing docs (implementation, recurring, maintenance, hosting, model dev, TCO)
  /operations                  # 8 SOPs (project delivery, maintenance, incident response, backup, security, handover, change management)
  /legal                       # 4 requirement docs (ownership, data protection, service agreement, SLA)
  /technical                   # Architecture, database schema, API docs, deployment, security, disaster recovery
  /product                     # PRD, user journeys, acceptance criteria, release roadmap

/app                           # Next.js 16 + TypeScript + Tailwind application
  /app                         # App Router pages
  /components                  # UI components (navigation, design system)
  /lib                         # Service catalogue data & pricing engine
  /api                         # API routes (enquiries)
```

## Key Features

- **Public website**: Home, Services (listing + category + detail pages), Pricing, About, Contact, Solutions, AI Engineering, How We Work, Portfolio, Resources
- **Pricing engine**: 5-step configurator supporting 14 pricing methodologies; NGN/USD billing; one-time vs recurring vs usage-based costs separated; 12- and 36-month total cost of ownership; print-friendly estimates
- **Enquiry submission**: No registration required; full configuration preserved; stored via API
- **All prices**: Marked as estimates requiring validation; no invented market research or supplier prices

## Technology Stack

- Next.js 16 (App Router), TypeScript, Tailwind CSS 4
- PostgreSQL + Prisma (schema in `/docs/technical/database-schema.md`)
- Modular monolith architecture (no microservices without demonstrated need)

## Getting Started

```bash
cd app
npm install
npm run dev
# Open http://localhost:3000
```

## Important Notes

- All market-facing prices are **estimates**, not guaranteed quotations
- Placeholder NGN/USD exchange rate (₦1,500 = $1) requires validation before issuing formal quotes
- GitHub push requires authentication: `git remote set-url origin https://<token>@github.com/...` or use SSH

## License

All rights reserved. Privex Labs.
