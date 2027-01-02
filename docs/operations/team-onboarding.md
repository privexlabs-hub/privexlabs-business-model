# Team Onboarding Guide — Privex Labs

**Document ID:** DOC-OPS-012  
**Version:** 1.1  
**Status:** Draft  
**Owner:** People & Operations Lead  
**Audience:** New team members (PMs, engineers, designers, sales, ops)

---

## 1. Welcome to Privex Labs

Privex Labs is a digital product engineering and infrastructure management company. We build, manage, and hand over digital assets (websites, software, AI solutions, infrastructure, education platforms) for Nigerian, African, and international clients.

Our core principle: **the client always owns their digital assets.** We never hold domains, payment gateways, or source code in our name. We act as collaborator with least-privilege access, never owner.

---

## 2. Where Everything Lives

All Privex Labs documentation is in this repository at `C:\\Users\\Dell 5401\\Downloads\\hary-business-model\\`.

```
hary-business-model/
├── docs/
│   ├── business/          # Business model, partnership, revenue, target markets
│   ├── catalogue/         # Service catalogue A–H (8 service categories)
│   ├── legal/             # Contracts, SLAs, data protection, licensing
│   ├── operations/        # SOPs: delivery, maintenance, incident, backup, security,
│   │                       handover, change management, scope management,
│   │                       project planning, documentation standards, client lifecycle,
│   │                       team onboarding (this doc), client archetypes, pricing clarity,
│   │                       client firing, lead generation, SLI/SLO/SLA framework
│   ├── ownership/         # Ownership docs: digital asset model, infrastructure access,
│   │                       handover audience, trust, providers, audit, pricing
│   ├── ownership/references/ # Provider setup checklist, Next.js/Tailwind pitfalls, ICANN UDRP
│   ├── pricing/           # Pricing methodology, implementation, maintenance, hosting,
│   │                       education, community, audit, model development, recurring, TCO
│   ├── product/           # PRD, acceptance criteria, release roadmap, user journeys
│   ├── research/          # Market research, competitor benchmark, infrastructure cost
│   └── technical/         # Architecture, database schema, API docs, deployment,
│                          security, disaster recovery
├── app/
│   ├── app/               # Next.js App Router (all routes live here)
│   │   ├── ownership/     # Client-facing ownership pages (13 pages)
│   │   ├── services/      # Service catalogue pages
│   │   ├── pricing/       # Pricing configurator
│   │   ├── onboarding/    # Client onboarding pages
│   │   ├── ...            # About, contact, portfolio, etc.
│   ├── components/        # UI components, navigation
│   ├── lib/               # services.ts, pricing.ts (data layer)
│   └── public/            # Assets
├── README.md
└── AGENTS.md
```

### Key file locations you'll use daily

| Purpose | Location |
|---|---|
| Service catalogue data | `app/lib/services.ts` |
| Pricing engine | `app/lib/pricing.ts` |
| All SOPs | `docs/operations/` |
| All ownership docs | `docs/ownership/` |
| Client-facing app pages | `app/app/` |
| Client lifecycle playbook | `docs/operations/client-lifecycle.md` |
| Client archetype system | `docs/operations/client-archetypes.md` |
| Pricing clarity framework | `docs/operations/pricing-clarity-framework.md` |
| SLI/SLO/SLA framework | `docs/operations/sli-slo-sla-framework.md` |
| SLA matrix | `docs/operations/sla-matrix.md` |
| Client firing policy | `docs/operations/client-firing-policy.md` |
| Lead generation pipeline | `docs/operations/lead-generation-pipeline.md` |
| Client tier management | `docs/operations/client-tier-management.md` |

---

## 3. Doc Library Catalog — What Each Doc Is, When to Use It

### Operations SOPs (`docs/operations/`)

| Doc ID | File | What it is | When to use it | Who uses it |
|---|---|---|---|---|
| DOC-OPS-001 | `project-delivery-sop.md` | End-to-end project workflow from lead to renewal | Every project — stage-gate reference | PM, Sales, Tech lead |
| DOC-OPS-002 | `maintenance-sop.md` | Maintenance operations: support plans, SLAs, patching | Post-go-live, active clients | PM, DevOps |
| DOC-OPS-003 | `incident-response.md` | Incident detection, containment, communication | When something breaks | DevOps, PM |
| DOC-OPS-004 | `backup-and-recovery.md` | Backup strategy, RTO/RPO, restore tests | Infrastructure setup, DR planning | DevOps |
| DOC-OPS-005 | `security-management.md` | Security controls, access reviews, WAF | Infrastructure setup, audits | DevOps, PM |
| DOC-OPS-006 | `client-handover.md` | Handover package, credential rotation, exit migration | Project completion, client exit | PM, DevOps |
| DOC-OPS-007 | `change-management.md` | Change request workflow, scope freeze | When scope changes mid-project | PM, Client |
| DOC-OPS-008 | `scope-management.md` | SOW definition, change control, approval gates | Project kickoff, change requests | PM, Sales |
| DOC-OPS-009 | `project-planning.md` | SOW, milestones, resources, communication, risk | Project planning phase | PM |
| DOC-OPS-010 | `documentation-standards.md` | Naming convention, review cadence, retention | Every document you create | Everyone |
| DOC-OPS-011 | `client-lifecycle.md` | New/existing/returning client scenarios, fees, exit | Client onboarding, renewal, exit | PM, Sales |
| DOC-OPS-012 | `team-onboarding.md` | This doc — new hire reference | Your first week | Everyone |
| DOC-OPS-013 | `client-archetypes.md` | Four client archetypes: Value Builder, White Glove, Elite, Signature Client | Identify client type at first contact, apply engagement model | PM, Sales |
| DOC-OPS-014 | `pricing-clarity-framework.md` | Everything has a price; tiered pricing by archetype; audit pricing | Pricing discussions, client proposals | PM, Sales, Finance |
| DOC-OPS-015 | `client-firing-policy.md` | When and how to fire troublesome clients; exit strategy | Problematic clients, code of conduct violations | PM, Leadership |
| DOC-OPS-016 | `lead-generation-pipeline.md` | Constant lead flow, calendar/booking system, pipeline health | Pipeline management, lead generation | Sales, Marketing |
| DOC-OPS-017 | `client-tier-management.md` | Tier definitions, rewards for good clients, boundaries for difficult clients | Client tier assignment, rewards | PM, Sales |
| DOC-OPS-018 | `sli-slo-sla-framework.md` | Service Level Indicators, Objectives, Agreements; three-layer model | Define measurable commitments per project | PM, DevOps |
| DOC-OPS-019 | `sla-matrix.md` | Metrics by project type and client tier; response vs resolution | SLA contract terms, incident response | PM, DevOps, Sales |

### Ownership Docs (`docs/ownership/`)

| Doc ID | File | What it is | When to use it |
|---|---|---|---|
| DOC-OWN-001 | `digital-asset-ownership-model.md` | Client owns assets; Privex Labs is collaborator | Contract discussions, client onboarding |
| DOC-OWN-002 | `digital-asset-audit-framework.md` | How to audit a client's digital assets | Brownfield clients, existing infrastructure |
| DOC-OWN-003 | `handover-recovery-framework.md` | Recovery when developer is unavailable | Client exit, emergency handover |
| DOC-OWN-004 | `infrastructure-management-model.md` | Model B managed infrastructure operations | When client wants us to manage infra |
| DOC-OWN-005 | `handover-audience-matrix.md` | Handover docs per audience type | Every handover package |
| DOC-OWN-006 | `infrastructure-access-framework.md` | Access tiers, least privilege, credential lifecycle | Setting up client access |
| DOC-OWN-007 | `provider-management-guide.md` | Service provider requirements | Working with AWS, Vercel, GitHub, etc. |
| DOC-OWN-008 | `root-causes-recovery-safe-transfer.md` | Root cause analysis for safe transfers | Incident recovery |
| DOC-OWN-009 | `trust-credential-recovery-framework.md` | Trust model, credential recovery | Security incidents, credential loss |
| DOC-OWN-010 | `service-provider-requirements.md` | Provider requirements checklist | Onboarding new service providers |
| DOC-OWN-011 | `asset-management-pricing.md` | Asset management fee categories | Pricing discussions |
| DOC-OWN-012 | `client-onboarding-guide.md` | Step-by-step client onboarding | New client kickoff |

---

## 4. Client Archetype System — Identify and Manage Every Client Type

Not every client is the same. Every client engages Privex Labs with different expectations, budgets, decision-making styles, and communication patterns. You must identify the archetype at first contact and apply the right engagement model.

### The Four Client Archetypes

| Archetype | Who they are | Internal name | Client-facing positioning |
|---|---|---|---|
| **Value Builder** | Price-motivated; wants maximum value at minimum cost; asks "which one is the cheapest?" | Value Builder | Starter & Growth plans |
| **White Glove** | Demanding, indecisive, impatient, overly critical; nothing satisfies them | White Glove | Premium, hands-on delivery with clear boundaries |
| **Elite** | Done the research; knows exactly how many pages, features, components; expects strategic thinking | Elite | Premium, expert delivery |
| **Signature Client** | Buys because of emotion and status; wants personalised stuff, ease, exclusivity | Signature Client | Exclusive, premium, status-driven delivery |

### How to Identify at First Contact

Listen to their first three questions:

- **First question about price** ("How much?", "What's the cheapest?") → **Value Builder**
- **Challenges every price** ("Why is it so expensive?") → **White Glove**
- **Specifies features/pages/components** ("How many pages?", "I want this logo set") → **Elite**
- **Asks about customisation and exclusivity** → **Signature Client**

### Engagement Rules by Archetype

| Rule | Value Builder | White Glove | Elite | Signature Client |
|---|---|---|---|---|
| Deposit | Yes (standard %) | Yes (higher %) | Yes (standard %) | Yes (premium %) |
| Revisions | 1 round | 1 round, then paid | 2 rounds | Unlimited within scope |
| Meetings | Scheduled only | Scheduled only, async-first | Scheduled, respectful | Concierge, flexible |
| Response time | 24 hours | 4 business hours (paid expedited) | 24 hours | 4 business hours |
| Audit fee | Always charged | Always charged (2x) | Always charged | Always charged |

**Core rule:** If a client will not accept itemised pricing, they do not become a client. Everything has a price — see DOC-OPS-014.

### Related Documents

- **DOC-OPS-013** `client-archetypes.md` — Full archetype definitions and identification matrix
- **DOC-OPS-014** `pricing-clarity-framework.md` — Tiered pricing by archetype, everything has a price
- **DOC-OPS-015** `client-firing-policy.md` — When and how to fire troublesome clients
- **DOC-OPS-016** `lead-generation-pipeline.md` — Constant lead flow, calendar/booking system
- **DOC-OPS-017** `client-tier-management.md` — Tier definitions, rewards for good clients

---

## 5. Service Level Framework — SLI, SLO, SLA

Every promise Privex Labs makes to a client must be measurable, time-bound, and accountable.

### Definitions

| Term | What it is | Example | Penalty? |
|---|---|---|---|
| **SLI** — Service Level Indicator | A measurable number about the service | Uptime %, response time in minutes, defects per release | No |
| **SLO** — Service Level Objective | The target you set for that number | Uptime ≥ 99.5%, acknowledge tickets within 4 business hours | No |
| **SLA** — Service Level Agreement | A target with a penalty attached — a promise to the client | Uptime ≥ 99.5% or 5% service credit | Yes |

**Golden rule:** A target without a penalty is an **SLO** (internal goal). A target with a penalty is an **SLA** (client promise). Never call an SLO an SLA.

### Response vs Resolution

| Metric | Definition | SLA target | Penalty |
|---|---|---|---|
| Response time | Time from ticket open to first human acknowledgment | ≤ 4 business hours | 10% monthly fee |
| Resolution time | Time from ticket open to full fix | P1: 4 hrs, P2: 1 day, P3: 3 days, P4: 1 week | None (complexity-dependent) |

Privex Labs commits to response times (SLAs). Resolution times are internal SLOs — we aim for them, but complexity varies.

### Related Documents

- **DOC-OPS-018** `sli-slo-sla-framework.md` — Full framework, three-layer model, escalation, penalty model
- **DOC-OPS-019** `sla-matrix.md` — Metrics by project type and client tier, contract integration guide

---

## 5. Client Onboarding Playbook — Step-by-Step

### Scenario A: New Client, New Implementation (Greenfield)

**When:** Client has no existing infrastructure or code. First-time project.

**Steps:**

1. **Enquiry** — Client fills pricing configurator on `/pricing`
2. **Discovery** — Schedule discovery call. Document in discovery notes.
3. **Paid discovery** (complex scopes only) — Fee agreed upfront, delivered as feasibility sign-off.
4. **Estimation** — Pricing engine generates estimate + implementation fee.
5. **Proposal** — Sales generates proposal from pricing engine.
6. **Contract** — Legal + client sign. Deposit paid (% of implementation fee).
7. **Kickoff** — PM shares project plan (DOC-OPS-009).
8. **Build** — Design → Development → QA → UAT.
9. **Deployment** — Production deployed after final payment.
10. **Training** — PM + trainer train client.
11. **Handover** — Full handover package delivered (DOC-OPS-006, DOC-OWN-005).
12. **Warranty** — 90-day warranty period.
13. **Maintenance** — Retainer signed. Recurring monthly fees begin.
14. **Renewal** — Annual renewal (domain + SSL + licences).

**Docs to share with client:** Proposal, contract, SOW, project plan, handover package, user manual, admin manual.

### Scenario B: New Client, Existing Infrastructure (Brownfield)

**When:** Client already has domain, hosting, code, or accounts.

**Steps:**

1. **Enquiry** — Client indicates existing infra in pricing configurator.
2. **Infrastructure audit** (paid or complimentary) — Tech lead audits existing assets. Produces audit report + 90-day action plan.
3. **Adoption decision** — Client decides: adopt, rebuild, or hybrid.
4. **Access inventory** — DevOps lists all accounts, credentials, secrets.
5. **Access transfer** — Client invites Privex Labs (least privilege). See DOC-OWN-006.
6. **Assessment & remediation** — Security scan, dependency review, performance baseline.
7. **Improvements / migration** — Build complete.
8. **UAT** — Client signs off.
9. **Deployment** — Live in production.
10. **Training & handover** — Handover package delivered.
11. **Maintenance** — Retainer signed (Model B optional).

**Docs to share with client:** Infrastructure audit report, access inventory, handover package, security scan results.

**What Privex Labs does NOT do:** Register domain in Privex Labs's name, create hosting under Privex Labs's corporate account, hold plaintext credentials, assume code ownership without IP transfer, fix issues outside scope without change request.

### Scenario C: Existing Client, Renewal / Expansion / Maintenance

**When:** Returning client with active or completed project.

**Steps:**

1. **Contact** — Client reaches out via portal or email.
2. **Review** — PM reviews existing project & contracts.
3. **Discovery** (if expansion) — New scope requirements.
4. **Estimation** — Pricing engine generates estimate + expansion fee.
5. **Proposal / amendment** — New contract or addendum.
6. **Deposit** (if new scope) — % of implementation fee.
7. **Implementation** — Build complete.
8. **UAT** — Client signs off.
9. **Deployment** — Live.
10. **Maintenance renewal** — Retainer renewed. Annual renewal fees (domain + SSL + licences).

**Returning client benefits:** Faster onboarding, known context, priority scheduling, possible credit toward implementation.

### Scenario D: Existing Client, End / Cancel / Finalise

**When:** Client wants to leave, cancel maintenance, or move to another developer.

**Steps:**

1. **Exit notice** — Client submits cancellation (per contract notice period, suggested 30 days).
2. **Exit interview** — PM captures reasons, documents.
3. **Final invoice & settlement** — Finance issues final invoice.
4. **Final handover package** — Delivered within 14 days (source code, DB schema, API docs, env template, deployment guide, testing docs, architecture, user/admin manuals, infra inventory, backup/restore instructions, dependency inventory).
5. **Credential rotation** — Within 7 days.
6. **Data export** — Within 7 days (CSV, JSON, SQL dump).
7. **Infrastructure transfer** — Within 14 days to client's account or new provider.
8. **DNS handover** — Within 7 days.
9. **Access revoked** — Privex Labs access removed within 7 days.
10. **Account closure** — Final invoice paid, account closed.
11. **Post-exit support** — 30-day window per contract.

**Docs to share with client:** Final handover package, data export, credential rotation confirmation, infrastructure transfer confirmation.

---

## 6. How to Use the Platform (Client-Facing App)

The app at `app/app/` is the client-facing platform. Key pages:

| Page | URL | Purpose | Show client? |
|---|---|---|---|
| Home | `/` | Value proposition, services overview | Yes |
| Services | `/services` | All 8 service categories (A–H) | Yes |
| Service detail | `/services/[category]/[id]` | Individual service details, pricing | Yes |
| Pricing configurator | `/pricing` | 5-step project configuration, estimate | Yes |
| Enquiry API | `/api/enquiries` | Client submits enquiry | Yes (form) |
| Ownership hub | `/ownership` | Digital asset ownership principle | Yes |
| Onboarding | `/ownership/onboarding` | Step-by-step onboarding for business clients AND students | Yes |
| Access | `/ownership/access` | Least-privilege access tiers (Viewer/Developer/Admin/Emergency) | Yes |
| Trust | `/ownership/trust` | Trust model, credential lifecycle, recovery pack | Yes |
| Handover | `/ownership/handover` | 14-day handover package, migration path | Yes |
| Audit | `/ownership/audit` | Digital asset audit framework, red flags | Yes |
| Providers | `/ownership/providers` | Service provider requirements, email chain, KYC/KYB | Yes |
| Pricing | `/ownership/pricing` | Asset management fee categories, pass-through, bundled | Yes |
| Scope management | `/ownership/scope-management` | SOW, scope freeze, change request workflow | Yes |
| Project planning | `/ownership/project-planning` | SOW, milestones, resource allocation, risk register | Yes |
| Infrastructure management | `/ownership/infrastructure-management` | Model B managed infrastructure | Yes |
| Handover audience | `/ownership/handover-audience` | Handover docs per audience type | Yes |
| Documentation standards | `/ownership/documentation-standards` | Naming convention, review cadence, retention | Yes |
| Client lifecycle | `/ownership/client-lifecycle` | New/existing/returning client scenarios, fees, exit | Yes |
| Client archetypes | `/ownership/client-archetypes` | Internal reference — client classification | No (internal) |
| SLA framework | `/ownership/sla-framework` | Internal reference — service levels | No (internal) |

**How to demo the platform to a client:**

1. Open `/pricing` — show the 5-step configurator
2. Open `/services` — walk through relevant service category
3. Open `/ownership/onboarding` — explain the onboarding journey
4. Open `/ownership/trust` — explain ownership principle (client owns assets)
5. Open `/ownership/handover` — explain what they receive at project end

---

## 7. How to Share Docs and Apps with Clients

### Sharing app pages

The app is public. Share URLs directly:

```
/pricing — "Configure your project and get an estimate"
/ownership/onboarding — "Here's our step-by-step onboarding process"
/ownership/trust — "Here's how we handle your assets and credentials"
/ownership/handover — "Here's what you receive when the project ends"
/services/[category] — "Here are the details of [service]"
```

### Sharing docs

Docs in `docs/` are internal. Do **not** share raw markdown files with clients. Instead:

1. **Extract client-relevant content** into a client-facing document (PDF, proposal, contract, handover package).
2. **Use the app pages** above as the client-facing view of the same information.
3. **For handover packages**, compile from DOC-OPS-006 and DOC-OWN-005 into a structured deliverable.

**Client-safe sharing checklist:**

- [ ] No plaintext credentials in any shared document
- [ ] No internal pricing assumptions marked "Assumption" shared without validation
- [ ] No internal team discussions or SOP details shared
- [ ] Use client-facing versions (proposal, contract, handover package, user manual)

---

## 8. Decision Matrix — Which Doc to Use When

| Situation | Doc to use | Where | How to communicate |
|---|---|---|---|
| New client enquiry | Pricing configurator → proposal | `/pricing` | "Configure your project here" |
| Client has existing infra | Infrastructure audit (DOC-OPS-011 Scenario B) | `docs/operations/client-lifecycle.md` | "We'll audit your existing setup first" |
| Scope change request | Change request workflow (DOC-OPS-008) | `docs/operations/scope-management.md` | "Here's our change control process" |
| Project kickoff | Project plan (DOC-OPS-009) | `docs/operations/project-planning.md` | "Here's your project plan and milestones" |
| Client wants us to manage infra | Model B (DOC-OWN-004) | `docs/ownership/infrastructure-management-model.md` | "Here's our managed infrastructure offering" |
| Handover at project end | Handover package (DOC-OPS-006, DOC-OWN-005) | `docs/operations/client-handover.md` | "Here's everything you need to run it yourself" |
| Client wants to leave | Exit process (DOC-OPS-011 Scenario D) | `docs/operations/client-lifecycle.md` | "Here's our exit and handover process" |
| Something breaks | Incident response (DOC-OPS-003) | `docs/operations/incident-response.md` | Internal — follow P1–P4 response |
| New team member joins | This doc (DOC-OPS-012) | `docs/operations/team-onboarding.md` | Internal — read this first |
| Document storage/naming | Documentation standards (DOC-OPS-010) | `docs/operations/documentation-standards.md` | Internal — follow naming convention |
| Identify client archetype | Client archetypes (DOC-OPS-013) | `docs/operations/client-archetypes.md` | Internal — classify client at first contact |
| Set service levels | SLA framework (DOC-OPS-018) | `docs/operations/sli-slo-sla-framework.md` | Internal — define measurable commitments |
| Client firing needed | Client firing policy (DOC-OPS-015) | `docs/operations/client-firing-policy.md` | Internal — follow exit process |

---

## 9. Communication Templates

### To a new client (after enquiry)

> Hi [Client Name], thanks for your enquiry. Here's how we work:
>
> 1. We start with a discovery call to understand your needs.
> 2. We provide a detailed proposal with implementation fee and recurring costs.
> 3. You always own your domain, source code, and payment gateway.
> 4. At project end, you receive a full handover package and can work with any developer.
>
> Next step: book a discovery call at [link]. You can also configure your project estimate at /pricing.

### To a client at handover

> Hi [Client Name], your project is complete. Here's your handover package:
>
> - Source code repository (in your GitHub account)
> - API documentation, database schema, deployment guide
> - Environment template and CI/CD configuration
> - User manual and admin manual
> - Infrastructure inventory and backup/restore instructions
> - All credentials rotated to you
>
> You own everything. We're available for a 30-day support window, and you can hire any developer to continue.

### To a client requesting exit

> Hi [Client Name], we've received your exit notice. Here's what happens next:
>
> 1. Final invoice issued (payable within [X] days)
> 2. Full handover package delivered within 14 days
> 3. Credentials rotated within 7 days
> 4. Data exported within 7 days
> 5. Infrastructure transferred to your account or new provider within 14 days
> 6. Our access revoked within 7 days
>
> You're free to hire any developer or move to any provider. No lock-in.

---

## 10. Your First Week Checklist

- [ ] Read this doc (DOC-OPS-012) — full read
- [ ] Read client lifecycle (DOC-OPS-011) — understand all 4 scenarios
- [ ] Read client archetypes (DOC-OPS-013) — understand all 4 client types
- [ ] Read project delivery SOP (DOC-OPS-001) — understand stage gates
- [ ] Read ownership model (DOC-OWN-001) — understand client ownership principle
- [ ] Read documentation standards (DOC-OPS-010) — learn naming convention
- [ ] Read pricing clarity framework (DOC-OPS-014) — understand itemised pricing
- [ ] Read SLA framework (DOC-OPS-018) — understand SLI/SLO/SLA
- [ ] Browse the app at localhost:3000 — walk through `/pricing`, `/services`, `/ownership/*`
- [ ] Review `app/lib/services.ts` and `app/lib/pricing.ts` — understand data layer
- [ ] Shadow a client onboarding call
- [ ] Ask your PM which projects you'll support and which docs apply

---

## 11. Assumptions Requiring Validation

- Notice period for exit (suggested 30 days) — confirm in contract
- Deposit percentage — confirm with Finance
- Warranty period length (suggested 90 days) — confirm with leadership
- Credit toward implementation for returning clients — confirm per engagement
- White Glove surcharge percentage — confirm with leadership
- Elite/Signature Client premium multipliers — confirm with leadership

---

**Document control:** Reviewed quarterly. Owner: People & Operations Lead. Last updated: [current date].
