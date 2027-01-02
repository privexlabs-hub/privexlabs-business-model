# SLA Matrix — Metrics by Project Type & Client Tier — Hary

**Document ID:** DOC-OPS-019  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Technical Project Manager  
**Audience:** Internal team + clients

---

## 1. Purpose

SLAs are not one-size-fits-all. This matrix defines which SLIs become SLAs (with penalties) for each project type and client tier. Everything else is an internal SLO — a goal, not a client promise.

---

## 2. SLI/SLO/SLA by Project Type

### A. Website Development (Fixed Price)

| SLI | SLO (internal) | SLA (client promise) | Penalty | Applies to |
|-----|---------------|---------------------|---------|------------|
| Milestone on-time rate | ≥ 90% | Milestone date in contract | 5% of milestone fee | All fixed-price |
| Critical defect rate | ≤ 3 per release | N/A | None | — |
| Client feedback turnaround | ≤ 5 business days | N/A | None | — |
| Uptime (post-launch, if Model B) | ≥ 99.5% | ≥ 99.5% monthly | 5% monthly fee | Model B only |

### B. Custom Software Development (Time & Materials)

| SLI | SLO (internal) | SLA (client promise) | Penalty | Applies to |
|-----|---------------|---------------------|---------|------------|
| Sprint velocity | ≥ 80% of planned | N/A | None | — |
| Bug escape rate | ≤ 5 per release | N/A | None | — |
| Code review turnaround | ≤ 2 business days | N/A | None | — |
| Uptime (if Model B) | ≥ 99.5% | ≥ 99.5% monthly | 5% monthly fee | Model B only |

### C. AI Solutions & Model Engineering

| SLI | SLO (internal) | SLA (client promise) | Penalty | Applies to |
|-----|---------------|---------------------|---------|------------|
| Model accuracy | ≥ 90% | N/A | None | — |
| API latency (p95) | ≤ 2 seconds | N/A | None | — |
| API uptime | ≥ 99% | ≥ 99% monthly | 5% monthly fee | Model B + API SLA |
| Training completion | ≤ agreed date | N/A | None | — |

### D. Automation & Integration

| SLI | SLO (internal) | SLA (client promise) | Penalty | Applies to |
|-----|---------------|---------------------|---------|------------|
| Workflow success rate | ≥ 98% | N/A | None | — |
| Integration uptime | ≥ 99.5% | ≥ 99.5% monthly | 5% monthly fee | Model B only |
| Data sync latency | ≤ 15 minutes | N/A | None | — |

### E. Infrastructure — Model A (Client-owned)

| SLI | SLO (internal) | SLA (client promise) | Penalty | Applies to |
|-----|---------------|---------------------|---------|------------|
| Deployment success | ≥ 95% | N/A | None | — |
| Handover completeness | 100% | N/A | None | — |
| Documentation accuracy | ≥ 95% | N/A | None | — |

*Model A: Client owns infrastructure. Privex Labs provides consulting/build. No uptime SLA — client manages ops.*

### F. Infrastructure — Model B (Privex Labs-managed)

| SLI | SLO (internal) | SLA (client promise) | Penalty | Applies to |
|-----|---------------|---------------------|---------|------------|
| Uptime | ≥ 99.5% | ≥ 99.5% monthly | 5% monthly fee | All Model B |
| First response | ≤ 4 business hours | ≤ 4 business hours | 10% monthly fee | All Model B |
| Backup restore | ≤ 4 hours | ≤ 4 hours | 10% monthly fee | Backup clients |
| Security patch cycle | ≤ 30 days | N/A | None | — |
| Monthly report delivery | ≤ 5 business days | N/A | None | — |

### G. Education & Training (Bootcamp, Courses)

| SLI | SLO (internal) | SLA (client promise) | Penalty | Applies to |
|-----|---------------|---------------------|---------|------------|
| Cohort completion rate | ≥ 70% | N/A | None | — |
| Certificate issuance | ≤ 5 business days | N/A | None | — |
| Session start on-time | ≥ 90% | N/A | None | — |

*Education is best-effort. No SLAs — learning outcomes depend on student effort.*

### H. Maintenance Retainer

| SLI | SLO (internal) | SLA (client promise) | Penalty | Applies to |
|-----|---------------|---------------------|---------|------------|
| First response | ≤ 4 business hours | ≤ 4 business hours | 10% monthly fee | All retainer |
| Critical fix (P1) | ≤ 4 hours | ≤ 4 hours | 10% monthly fee | All retainer |
| Patch cycle | ≤ 30 days | N/A | None | — |
| Monthly service report | ≤ 5 business days | N/A | None | — |

---

## 3. SLI/SLO/SLA by Client Tier

| Tier | Uptime SLA | Response SLA | Delivery SLA | Penalty cap | Review cadence |
|------|-----------|-------------|-------------|-------------|----------------|
| Value Builder | None (best effort) | None (business hours) | None (estimate) | N/A | Monthly |
| White Glove | None (best effort) | ≤ 4 business hours (paid expedited) | None (estimate) | N/A | Weekly |
| Elite | ≥ 99.5% (if Model B) | ≤ 2 business hours | ≤ 2 days late | 10% of monthly fee | Weekly |
| Signature Client | ≥ 99.9% (if Model B) | ≤ 1 business hour | ≤ 1 day late | 15% of monthly fee | Weekly + executive review |

---

## 4. Response vs Resolution — Critical Distinction

| Metric | Definition | SLA target | Penalty |
|--------|-----------|------------|---------|
| Response time | Time from ticket open to first human acknowledgment | ≤ 4 business hours | 10% monthly fee |
| Resolution time | Time from ticket open to full fix | Depends on severity (P1: 4 hrs, P2: 1 day, P3: 3 days, P4: 1 week) | No penalty (complexity-dependent) |

**Rule:** Privex Labs commits to response times (SLAs). Resolution times are SLOs — we aim for them, but complexity varies. Clients pay for response, not guaranteed resolution of unknown complexity.

---

## 5. How to Read This Matrix as a Team Member

1. **Find your project type** (A–H above)
2. **Find your client tier** (Value Builder / White Glove / Elite / Signature Client)
3. **Identify which SLIs are SLAs** — those have penalties
4. **Everything else is an SLO** — internal target, no client penalty
5. **If a client asks about a metric not listed as SLA** — it's not promised. Refer to contract.

---

## 6. Contract Integration — What Goes in the SLA Section

Every client contract's SLA section must include:

| Element | Required? | Source |
|---------|-----------|--------|
| Which SLIs are SLAs | Yes | This matrix, project type row |
| Target values | Yes | This matrix, SLA column |
| Penalty amounts | Yes | This matrix, Penalty column |
| Penalty cap (max credit) | Yes | Tier table |
| Exclusions | Yes | SLA exclusions (Section 10 of framework) |
| Response vs resolution distinction | Yes | Section 4 above |
| Review cadence | Yes | Tier table |

**Rule:** If it's not written in the contract as an SLA with a penalty, it is not enforceable and not promised.

---

## 7. Assumptions Requiring Validation

- Penalty percentages per tier to be confirmed by Finance and Legal
- Uptime targets for Model B infrastructure tiers to be defined
- Education "best effort" position to be confirmed with legal
- Auto-credit invoicing process to be built
