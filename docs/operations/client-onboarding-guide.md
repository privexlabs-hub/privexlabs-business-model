# Client Onboarding Guide — Privex Labs

**Document ID:** DOC-OWN-012  
**Version:** 1.0  
**Status:** Draft  
**Owner:** Project Manager  
**Audience:** Client-facing team (PM, Sales, Tech lead)

---

## 1. Purpose

Step-by-step guide for onboarding a new client onto Privex Labs's platform. Covers all four client scenarios: new implementation, existing infrastructure, returning client renewal/expansion, and client exit.

---

## 2. Before You Start

### Prerequisites

- [ ] Client has submitted enquiry via `/pricing` or contacted sales directly
- [ ] Discovery call scheduled
- [ ] Pricing engine estimate generated
- [ ] Proposal issued and accepted
- [ ] Contract signed
- [ ] Deposit received (Finance confirms)

### Access you need

- [ ] Client portal access (your Privex Labs account)
- [ ] Pricing engine access (`app/lib/pricing.ts`)
- [ ] Service catalogue access (`app/lib/services.ts`)
- [ ] Document storage location (per DOC-OPS-010 naming convention)
- [ ] Client archetype identification checklist (see Section 2.2 below)

### 2.2 Identify Client Archetype at First Contact

Before proposing, identify which archetype the client belongs to. Listen to their first three questions:

| First question focus | Archetype | Internal name | Engagement approach |
|---|---|---|---|
| "How much?" / "What's the cheapest?" | Price-motivated | Value Builder | Clear itemised pricing, visible upgrade path |
| "Why is it so expensive?" | Challenging, demanding | White Glove | Premium pricing, rigid boundaries, paid revisions |
| "How many pages/features?" / "I want this logo set" | Research-driven, specific | Elite | Market rate, senior team, strategic delivery |
| "Can you customise this?" / Exclusivity | Emotional, status-driven | Signature Client | VIP treatment, concierge, white-glove |

**Rule:** Every archetype gets itemised pricing. Everything has a price. Nothing is free.


---

## 3. Scenario A: New Client, New Implementation (Greenfield)

**When:** Client has no existing infrastructure or code.

### Step-by-step

| # | Step | Owner | Deliverable | Doc reference |
|---|------|-------|-------------|---------------|
| 1 | Discovery meeting | PM + Tech lead | Discovery notes | DOC-OPS-001 |
| 2 | Paid discovery (complex) | PM | Feasibility sign-off | DOC-OPS-001 |
| 3 | Requirements gathering | PM | Requirements spec | — |
| 4 | Technical feasibility | Tech lead | Feasibility sign-off | — |
| 5 | Project estimation | Pricing engine | Estimate + implementation fee | DOC-OPS-001 |
| 6 | Proposal generation | Sales | Proposal | DOC-OPS-001 |
| 7 | Contract execution | Legal + Client | Signed contract | DOC-LEGAL-* |
| 8 | Deposit payment | Finance | Deposit received | DOC-OPS-001 |
| 9 | Project kickoff | PM | Kickoff held, plan shared | DOC-OPS-009 |
| 10 | Design | Designer | Designs | — |
| 11 | Client design approval | Client | Approval signed | — |
| 12 | Development | Engineers | Build complete | — |
| 13 | Internal QA | QA | QA passed | — |
| 14 | UAT | Client | UAT sign-off | — |
| 15 | Change requests | PM + Client | Change log updated | DOC-OPS-008 |
| 16 | Final payment | Finance | Final payment received | DOC-OPS-001 |
| 17 | Production deployment | DevOps | Live in production | — |
| 18 | Training | PM + Trainer | Client trained | — |
| 19 | Handover | PM | Handover package delivered | DOC-OPS-006 |
| 20 | Warranty period | PM | 90-day warranty | DOC-OPS-001 |
| 21 | Maintenance subscription | Sales | Retainer signed | DOC-OPS-002 |

### Fees to communicate to client

| Fee | When | Amount |
|-----|------|--------|
| Implementation fee | One-time, at project start | Per pricing engine |
| Discovery fee | Optional, complex scopes | Per pricing engine |
| Deposit | At contract signing | % of implementation fee |
| Recurring monthly | From go-live | Hosting + support + maintenance |
| Annual renewal | Year 1+ | Domain + SSL + software licences |

### What the client owns from day one

- Domain name (registered in client's name)
- Source code repository (in client's GitHub account)
- Hosting/cloud account (Model A client-owned or Model B Privex Labs-managed)
- Payment gateway merchant account (client's KYC)
- Business email (client's domain)
- All project documentation and source code

---

## 4. Scenario B: New Client, Existing Infrastructure (Brownfield)

**When:** Client already has domain, hosting, code, or accounts.

### Step-by-step

| # | Step | Owner | Deliverable | Doc reference |
|---|------|-------|-------------|---------------|
| 1 | Enquiry with existing infra details | Client | Configuration saved | — |
| 2 | Infrastructure audit | Tech lead | Audit report + 90-day action plan | DOC-OWN-002 |
| 3 | Adoption decision | Client | Adopt / rebuild / hybrid | — |
| 4 | Project estimation | Pricing engine | Estimate (implementation + migration) | DOC-OPS-001 |
| 5 | Proposal generation | Sales | Proposal | DOC-OPS-001 |
| 6 | Contract execution | Legal + Client | Signed contract | DOC-LEGAL-* |
| 7 | Deposit payment | Finance | Deposit received | DOC-OPS-001 |
| 8 | Access inventory | DevOps | List of all accounts, credentials, secrets | DOC-OWN-006 |
| 9 | Access transfer | Client → Privex Labs | Client invites Privex Labs (least privilege) | DOC-OWN-006 |
| 10 | Assessment & remediation | Engineers | Security scan, dependency review, baseline | — |
| 11 | Improvements / migration | Engineers | Build complete | — |
| 12 | UAT | Client | UAT sign-off | — |
| 13 | Final payment | Finance | Final payment received | DOC-OPS-001 |
| 14 | Production deployment | DevOps | Live in production | — |
| 15 | Training & handover | PM + Trainer | Handover package delivered | DOC-OPS-006 |
| 16 | Maintenance subscription | Sales | Retainer signed (Model B optional) | DOC-OPS-002 |

### Fees to communicate to client

| Fee | When | Amount |
|-----|------|--------|
| Infrastructure audit | One-time, before work starts | Per pricing engine |
| Implementation fee | One-time, improvements/migration | Per pricing engine |
| Deposit | At contract signing | % of implementation fee |
| Recurring monthly | From go-live | Hosting + support + maintenance |

### What Privex Labs does NOT do

- Take over client's domain or payment gateway ownership
- Hold plaintext client credentials
- Assume ownership of existing code without written IP transfer
- Promise to fix issues outside agreed scope without a change request

### What the client retains

- Domain name (already client-owned)
- Existing source code (client retains IP)
- Payment gateway merchant account (client's KYC)
- All client data (exported and preserved during migration)

---

## 5. Scenario C: Existing Client, Renewal / Expansion / Maintenance

**When:** Returning client with active or completed project.

### Step-by-step

| # | Step | Owner | Deliverable | Doc reference |
|---|------|-------|-------------|---------------|
| 1 | Client contacts Privex Labs | Client | Enquiry via portal | — |
| 2 | Review existing project & contracts | PM | Current state assessment | — |
| 3 | Discovery for new scope (if expansion) | PM + Tech lead | Requirements spec | — |
| 4 | Project estimation | Pricing engine | Estimate | DOC-OPS-001 |
| 5 | Proposal generation | Sales | Proposal | DOC-OPS-001 |
| 6 | Contract execution or amendment | Legal + Client | Signed contract / addendum | DOC-LEGAL-* |
| 7 | Deposit payment (if new scope) | Finance | Deposit received | DOC-OPS-001 |
| 8 | Implementation | Engineers | Build complete | — |
| 9 | UAT | Client | UAT sign-off | — |
| 10 | Final payment | Finance | Final payment received | DOC-OPS-001 |
| 11 | Production deployment | DevOps | Live in production | — |
| 12 | Maintenance subscription renewal | Sales | Retainer renewed | DOC-OPS-002 |
| 13 | Handover of new deliverables | PM | Updated handover package | DOC-OPS-006 |

### Fees to communicate to client

| Fee | When | Amount |
|-----|------|--------|
| Renewal fee | Annual, maintenance/SaaS | Per maintenance package |
| Expansion implementation fee | One-time, new scope | Per pricing engine |
| Deposit | At contract signing (expansion) | % of implementation fee |
| Recurring monthly | Ongoing | Hosting + support + maintenance |
| Annual renewal | Year 1+ | Domain + SSL + software licences |
| Usage-based | Monthly | AI tokens, automation runs, messages |

## 6. Service Level Commitments (SLI/SLO/SLA)

Every client engagement has measurable service levels. Before proposing, identify which SLAs apply to this client's project type and tier.

### SLI vs SLO vs SLA

| Term | What it is | Example | Client-facing? |
|---|---|---|---|
| **SLI** — Indicator | Measurable number | Uptime %, response time | No (internal) |
| **SLO** — Objective | Internal target | Uptime ≥ 99.5%, response ≤ 4 hrs | No (internal) |
| **SLA** — Agreement | Target + penalty = client promise | Uptime ≥ 99.5% or 5% credit | Yes (in contract) |

**Rule:** Only what's in the signed contract as an SLA with a penalty is promised to the client. Internal SLOs are not shared as guarantees.

### Common SLAs by Project Type

| Project type | Typical SLA | Penalty if missed |
|---|---|---|
| Website (fixed price) | Milestone date | 5% of milestone fee |
| Infrastructure Model B | Uptime ≥ 99.5%, response ≤ 4 hrs | 5% / 10% monthly fee |
| AI solutions | API uptime ≥ 99% | 5% monthly fee |
| Maintenance retainer | Response ≤ 4 business hrs | 10% monthly fee |
| Education & training | None (best effort) | N/A |

### Related Documents

- **DOC-OPS-018** `sli-slo-sla-framework.md` — Full framework, three-layer model
- **DOC-OPS-019** `sla-matrix.md` — Metrics by project type and client tier

---

### What stays the same

- Domain name remains client-owned
- Source code repository remains client-owned
- Payment gateway remains client's merchant account
- All existing documentation and handover package remain valid
- Client data remains client's property

### Returning client benefits

- Faster onboarding (infrastructure already exists)
- Known context (no re-discovery of business)
- Priority scheduling for existing clients
- Possible credit toward implementation (some audits offer credit)

---

## 6. Scenario D: Existing Client — End / Cancel / Finalise

**When:** Client wants to leave, cancel maintenance, or move to another developer.

### Step-by-step

| # | Step | Owner | Timeline | Deliverable |
|---|------|-------|----------|-------------|
| 1 | Client submits exit notice | Client | Per contract notice | Exit notice |
| 2 | Exit interview | PM | Documented | Exit interview record |
| 3 | Final invoice & settlement | Finance | Final payment received | Final invoice |
| 4 | Final handover package | PM | Within 14 days | Handover package |
| 5 | Credential rotation | DevOps | Within 7 days | New credentials to client |
| 6 | Data export | DevOps | Within 7 days | CSV, JSON, SQL dump |
| 7 | Infrastructure transfer | DevOps | Within 14 days | To client account or new provider |
| 8 | DNS handover | DevOps | Within 7 days | DNS records transferred |
| 9 | Privex Labs access revoked | Client | Within 7 days | Access removed |
| 10 | Account closure | Finance | Final invoice paid | Account closed |
| 11 | Post-exit support | Privex Labs | 30 days per contract | Support window |

### What the client receives at exit

| Item | Timeline |
|------|----------|
| Full handover package | Within 14 days |
| Credential rotation | Within 7 days |
| Data export | Within 7 days |
| Infrastructure transfer | Within 14 days |
| DNS handover | Within 7 days |

### What Privex Labs does at exit

- Revokes all access to client systems within 7 days
- Deletes local copies of client code and credentials
- Logs all revocation actions
- Does not retain client data beyond contract terms
- Does not prevent client from moving to another developer

---

## 7. Client-Facing Pages to Share

Share these URLs with clients during onboarding:

| Page | URL | When to share |
|------|-----|---------------|
| Pricing configurator | `/pricing` | Initial enquiry, estimate |
| Service details | `/services/[category]/[id]` | Service discussion |
| Onboarding process | `/ownership/onboarding` | After contract signed |
| Access tiers | `/ownership/access` | Before access transfer |
| Trust model | `/ownership/trust` | Early in relationship |
| Handover | `/ownership/handover` | Near project completion |
| Providers | `/ownership/providers` | Infrastructure setup |
| Client lifecycle | `/ownership/client-lifecycle` | Renewal or exit discussions |

---

## 8. Communication Scripts

### Discovery call intro

> "Thanks for meeting with us. Today we'll understand your business needs, look at your existing infrastructure if you have any, and figure out the best path forward. You'll always own your domain, code, and payment gateway — we're here as your collaborator, not your landlord."

### Proposal walkthrough

> "Here's your proposal. The implementation fee is a one-time cost to build everything. After launch, you'll have recurring monthly costs for hosting and support, and annual renewals for domain and SSL. At any point, you can take everything with you — full handover package, no lock-in."

### Handover delivery

> "Your project is live. Here's your complete handover package: source code, documentation, credentials, and infrastructure inventory. You own everything. We're here for 30 days of support, and you can work with any developer going forward."

### Exit conversation

> "We're sorry to see you go. Here's your exit timeline: final invoice, handover package within 14 days, credentials rotated within 7 days, data exported within 7 days, and infrastructure transferred within 14 days. You're free to hire any developer or move to any provider."

---

## 9. Common Pitfalls to Avoid

| Pitfall | Why it matters | How to avoid |
|---------|---------------|--------------|
| Sharing internal pricing assumptions marked "Assumption" with client | Creates false expectations | Only share confirmed pricing from proposal |
| Holding plaintext client credentials | Security risk | Use password manager, never plaintext docs |
| Starting change work without written approval | Scope creep, payment disputes | Follow DOC-OPS-008 change request workflow |
| Registering domain in Privex Labs's name | Client loses ownership | Always register in client's name |
| Skipping infrastructure audit on brownfield | Unknown risks, hidden costs | Always audit before adopting existing infra |
| No handover package at exit | Client can't continue work | Always deliver per DOC-OPS-006 |

---

## 10. Related Documents

| Doc ID | File | Relevance |
|--------|------|-----------|
| DOC-OPS-001 | `project-delivery-sop.md` | End-to-end workflow |
| DOC-OPS-002 | `maintenance-sop.md` | Post-go-live support |
| DOC-OPS-006 | `client-handover.md` | Handover package contents |
| DOC-OPS-008 | `scope-management.md` | Change control |
| DOC-OPS-009 | `project-planning.md` | Project plan |
| DOC-OPS-011 | `client-lifecycle.md` | All 4 client scenarios |
| DOC-OWN-001 | `digital-asset-ownership-model.md` | Client ownership principle |
| DOC-OWN-002 | `digital-asset-audit-framework.md` | Brownfield audits |
| DOC-OWN-005 | `handover-audience-matrix.md` | Audience-specific handover |
| DOC-OWN-006 | `infrastructure-access-framework.md` | Access tiers |
| DOC-OPS-013 | `client-archetypes.md` | Client archetype classification |
| DOC-OPS-014 | `pricing-clarity-framework.md` — Itemised pricing by archetype |
| DOC-OPS-015 | `client-firing-policy.md` — When and how to fire troublesome clients |
| DOC-OPS-016 | `lead-generation-pipeline.md` — Constant lead flow and pipeline |
| DOC-OPS-017 | `client-tier-management.md` — Client tier definitions and rewards |
| DOC-OPS-018 | `sli-slo-sla-framework.md` — SLI/SLO/SLA service level framework |
| DOC-OPS-019 | `sla-matrix.md` — SLA metrics by project type and client tier |

---

**Document control:** Reviewed quarterly. Owner: Project Manager. Last updated: [current date].
