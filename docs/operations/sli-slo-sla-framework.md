# Service Level Framework — SLI, SLO, SLA — Privex Labs

**Document ID:** DOC-OPS-018  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Technical Project Manager / Legal & Technology Risk Analyst  
**Audience:** Internal team + clients

---

## 1. Purpose

Every promise Privex Labs makes to a client must be measurable, time-bound, and accountable. This document establishes Privex Labs's **Service Level Framework** — SLI, SLO, SLA — so that:

- Every client knows exactly what they are promised, how it is measured, and what happens if it is missed
- Every internal team member knows what metric they own, what target they must hit, and what to do when they miss
- Penalties are clear, pre-agreed, and attached only to promises (SLAs), not to aspirations (SLOs)
- The system works across all project types — websites, custom software, AI, automation, infrastructure, education — without being one-size-fits-all

---

## 2. Definitions

| Term | What it is | Example | Who owns it | Penalty? |
|------|-----------|---------|-------------|----------|
| **SLI** — Service Level Indicator | A measurable number about the service | "Uptime %", "Response time in minutes", "Defects per release" | Internal team | No |
| **SLO** — Service Level Objective | The target you set for that number | "Uptime ≥ 99.5%", "Acknowledge tickets within 4 business hours" | Internal team | No |
| **SLA** — Service Level Agreement | A target with a penalty attached — a promise to the client | "Uptime ≥ 99.5% or 5% service credit" | Client-facing contract | Yes |

**Golden rule:** A target without a penalty is an SLO (internal goal). A target with a penalty is an SLA (client promise). Never call an SLO an SLA.

---

## 3. The Three-Layer Model

### Layer 1: SLI — What we measure

Every project phase has SLIs. Examples by phase:

| Phase | SLI | How measured | Owner |
|-------|-----|--------------|-------|
| Discovery | Discovery completion rate | % of discovery sessions completed on schedule | PM |
| Estimation | Estimate accuracy | % variance between estimate and actual | PM + Tech lead |
| Development | Defect escape rate | Bugs found in QA vs. production | QA |
| Deployment | Deployment success rate | % successful vs. failed deploys | DevOps |
| Support | First response time | Minutes from ticket open to first reply | Support |
| Maintenance | Backup verification success | % of scheduled backups verified restorable | DevOps |

### Layer 2: SLO — What we aim for

Each SLI has an internal target. SLOs are not shared as penalties with clients — they are internal commitments.

| SLI | SLO (internal target) | Review frequency | Owner |
|-----|----------------------|------------------|-------|
| Uptime | ≥ 99.5% monthly | Monthly | DevOps |
| First response | ≤ 4 business hours | Weekly | Support |
| Defect escape | ≤ 5% of total defects | Per release | QA |
| Deployment success | ≥ 95% | Per deploy | DevOps |
| Invoice accuracy | 100% | Monthly | Finance |

### Layer 3: SLA — What we promise (with penalty)

Only some SLOs become SLAs — those the client pays for and that carry a penalty if missed.

| SLA | Target | Penalty if missed | Applies to |
|-----|--------|-------------------|------------|
| Uptime SLA | ≥ 99.5% monthly | 5% service credit | Model B managed infrastructure |
| Response SLA | ≤ 4 business hours | 10% service credit | Maintenance retainer clients |
| Delivery SLA | Milestone on date | 5% of milestone fee | Fixed-price projects |
| Data restore SLA | ≤ 4 hours | 10% service credit | Backup clients |

---

## 4. SLAs Are Not One-Size-Fits-All

SLAs vary by project type, client tier, and contract. Examples:

| Project type | Typical SLIs | Typical SLOs | Typical SLAs (with penalty) |
|--------------|-------------|--------------|-----------------------------|
| Website (fixed price) | Milestone on time, defect rate | Milestone ≤ 2 days late, defects ≤ 3/critical | Delivery date penalty: 5% of milestone |
| Custom software | Sprint velocity, bug escape | Velocity ≥ 80% planned, bugs ≤ 5/critical | N/A (time & materials) |
| Infrastructure (Model B) | Uptime, backup restore, response | Uptime ≥ 99.5%, response ≤ 4 hrs | Uptime 5% credit, response 10% credit |
| AI solution | Model accuracy, API latency | Accuracy ≥ 90%, latency ≤ 2s | N/A (best effort) |
| Education (bootcamp) | Cohort completion, cert issue | Completion ≥ 70%, cert ≤ 5 days | N/A (best effort) |
| Maintenance retainer | Response time, patch cycle | Response ≤ 4 hrs, patches ≤ 30 days | Response 10% credit |

**Rule:** The SLA section of every contract must list which SLIs become SLAs, with targets and penalties. Nothing else is a promise.

---

## 5. Internal Visibility — Every Phase, Every Owner

Every pipeline stage must have a visible SLI/SLO so anyone can pick up the work and know where things stand.

| Pipeline stage | SLI | SLO | Owner | If missed → immediate action | Who to involve |
|---------------|-----|-----|-------|------------------------------|----------------|
| Lead captured | Lead response time | ≤ 24 hours | Sales | Call client same day | PM |
| Discovery complete | Discovery on schedule | ≤ 5 business days | PM | Escalate to tech lead | Tech lead |
| Estimate sent | Estimate accuracy | ±15% variance | PM | Re-estimate with tech lead | Tech lead + Finance |
| Contract signed | Deposit received | ≤ 3 business days | Finance | Pause work, notify PM | PM |
| Design approved | Client approval turnaround | ≤ 5 business days | Designer | Follow up daily | PM |
| Build complete | QA pass rate | ≥ 90% first pass | QA | Fix defects, re-test | Engineers |
| UAT sign-off | Client feedback turnaround | ≤ 5 business days | PM | Daily check-in | Client + PM |
| Deployed | Deployment success | ≥ 95% | DevOps | Rollback, incident call | DevOps + PM |
| Handover delivered | Handover within 14 days | 100% on time | PM | Escalate to leadership | Leadership |
| Support ticket | First response | ≤ 4 business hours | Support | Page on-call | DevOps on-call |

**Rule:** Any team member can open any client's pipeline record and see the SLI, SLO, owner, and escalation path. No tribal knowledge.

---

## 6. Escalation & Incident Response

When an SLO is at risk or an SLA is breached:

### Severity Levels

| Severity | Definition | Response target | Resolution target | Who leads | Who to involve |
|----------|-----------|-----------------|-------------------|-----------|----------------|
| P1 — Critical | Production down, data loss, security breach | Immediate (30 min) | ≤ 4 hours | DevOps on-call | PM, Tech lead, Client |
| P2 — High | Major feature broken, no workaround | ≤ 2 business hours | ≤ 1 business day | Tech lead | Engineers, PM |
| P3 — Medium | Minor bug, workaround exists | ≤ 4 business hours | ≤ 3 business days | QA | Engineers |
| P4 — Low | Cosmetic, documentation | ≤ 1 business day | ≤ 1 week | PM | Designer/Engineer |

### Immediate Action Checklist (any missed SLO/SLA)

1. **Acknowledge** — Confirm the issue within response target
2. **Assess** — Determine severity, impact, root cause
3. **Communicate** — Notify client (if SLA), PM, and relevant owner
4. **Contain** — Stop further damage (rollback, disable, isolate)
5. **Fix** — Resolve within resolution target
6. **Report** — Post-incident report within 48 hours (P1/P2) or 5 days (P3/P4)
7. **Credit** — If SLA missed, apply penalty automatically, no client request needed

---

## 7. Client Communication — What Clients See

Clients never see internal SLOs as promises. They see only SLAs in their contract.

| Client-facing document | What it contains | SLI/SLO/SLA layer |
|----------------------|-----------------|-------------------|
| Proposal | Estimated timeline, milestone dates | SLO (no penalty) |
| Contract/SLA section | Uptime target, response target, penalty credits | SLA (with penalty) |
| Monthly service report | Uptime %, response times, incidents | SLI (measured) |
| Handover package | Final metrics, defect log | SLI (historical) |

**Client communication rule:** If it's not in the signed contract as an SLA with a penalty, Privex Labs does not promise it to the client. Internal SLOs are not shared as guarantees.

---

## 8. Penalty Model (SLA Credits)

| SLA type | Missed target | Penalty | Auto-applied? |
|----------|--------------|---------|---------------|
| Uptime | < 99.5% monthly | 5% of monthly fee | Yes |
| Response | > 4 business hours | 10% of monthly fee | Yes |
| Delivery | Milestone late | 5% of milestone fee | Yes |
| Data restore | > 4 hours | 10% of monthly fee | Yes |

**Rule:** Penalties are automatic. Client does not need to request. PM issues credit note within 5 business days of confirmed miss.

---

## 9. SLA Exclusions (No Penalty)

| Exclusion | Reason |
|-----------|--------|
| Third-party outages (AWS, Vercel, GitHub, Paystack) | Outside Privex Labs control |
| Client-caused failures | Client responsibility |
| Unapproved changes | Scope change, not SLA breach |
| Unpaid subscriptions | Service suspended |
| External provider restrictions | Vendor limitation |
| Force majeure | Unavoidable |

---

## 10. Review & Adjustment

| Review | Frequency | Owner | What changes |
|--------|-----------|-------|--------------|
| SLI/SLO review | Monthly | PM + Tech lead | Targets, metrics |
| SLA contract review | Per contract renewal | Legal + PM | Penalty terms, coverage |
| Incident review | Post-incident (P1/P2) | DevOps + PM | Process, prevention |
| Framework review | Quarterly | Leadership | Document updates |

---

## 11. Assumptions Requiring Validation

- Penalty percentages to be confirmed by Finance and Legal
- Uptime targets per infrastructure tier to be defined
- Client communication templates to be approved
- Auto-credit process to be built into invoicing
