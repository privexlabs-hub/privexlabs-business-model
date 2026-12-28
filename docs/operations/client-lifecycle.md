# Client Lifecycle & Engagement Models — Hary

**Document ID:** DOC-OPS-011  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Technical Project Manager

---

## 1. Purpose

Every client engagement starts from a different point. Hary structures onboarding, delivery, maintenance, renewal, and exit around **four client scenarios**:

| Scenario | Description | Typical Entry Point |
|---|---|---|
| **New client, new implementation** | Greenfield project — no existing infrastructure or code | Discovery → SOW → Build → Handover |
| **New client, existing infrastructure** | Brownfield — client has domain, hosting, code, or accounts already | Audit → Integration plan → Adopt → Build |
| **Existing client, renewal / expansion** | Returning client — maintenance renewal, additional services, or new project | Review → Proposal → Execute |
| **Existing client, end / cancel / finalise** | Client leaving — handover, data export, access revocation, offboarding | Exit notice → Handover → Revoke → Close |

This document ties together scope management, pricing, infrastructure models, handover, onboarding, and offboarding so clients can get onboarded **or end faster** — whether they are new, returning, or existing.

---

## 2. Scenario A: New Client, New Implementation (Greenfield)

**Typical for:** First-time website, custom software, AI agent, automation, or education enrolment with no existing infrastructure.

### 2.1 Client Journey

| Step | Action | Owner | Deliverable |
|---|---|---|---|
| 1 | Project enquiry via pricing configurator | Client | Configuration saved |
| 2 | Discovery meeting | PM + Tech lead | Requirements spec |
| 3 | Paid discovery (complex scopes) | PM | Feasibility sign-off |
| 4 | Project estimation | Pricing engine | Estimate + implementation fee |
| 5 | Proposal generation | Sales | Proposal with implementation fee + recurring costs |
| 6 | Contract execution | Legal + Client | Signed contract |
| 7 | Deposit payment | Finance | Deposit received |
| 8 | Project kickoff | PM | Kickoff held, plan shared |
| 9 | Design & development | Engineers | Build complete |
| 10 | Internal QA | QA | QA passed |
| 11 | Client acceptance testing (UAT) | Client | UAT sign-off |
| 12 | Change requests (if any) | PM + Client | Change log updated |
| 13 | Final payment | Finance | Final payment received |
| 14 | Production deployment | DevOps | Live in production |
| 15 | Training | PM + Trainer | Client trained |
| 16 | Handover | PM | Handover package delivered |
| 17 | Warranty period | PM | Warranty expires |
| 18 | Maintenance subscription | Sales | Retainer signed |

### 2.2 Fees That Apply

| Fee Type | When Charged | Amount |
|---|---|---|
| Implementation fee | One-time, at project start | Per pricing engine (one-time development cost) |
| Discovery fee | Optional, for complex scopes | Paid discovery amount |
| Deposit | At contract signing | % of implementation fee (per contract) |
| Recurring monthly | From go-live | Hosting + support + maintenance (per package) |
| Annual renewal | Year 1+ | Domain + SSL + software licences |

### 2.3 What the Client Owns From Day One

- Domain name (registered in client's name)
- Source code repository (in client's GitHub account)
- Hosting/cloud account (client-owned, Model A — or Hary-managed, Model B)
- Payment gateway merchant account (client's KYC)
- Business email (client's domain)
- All project documentation and source code

---

## 3. Scenario B: New Client, Existing Infrastructure (Brownfield / Adopt)

**Typical for:** Client already has a domain, hosting, GitHub repo, or legacy application and wants Hary to improve, migrate, or take over management.

### 3.1 Client Journey

| Step | Action | Owner | Deliverable |
|---|---|---|---|
| 1 | Project enquiry via pricing configurator | Client | Configuration + existing infra details |
| 2 | Infrastructure audit (paid or complimentary) | Tech lead | Full written audit report + 90-day action plan |
| 3 | Adoption decision | Client | Decide: adopt, rebuild, or hybrid |
| 4 | Project estimation | Pricing engine | Estimate (implementation + migration, if any) |
| 5 | Proposal generation | Sales | Proposal with implementation fee |
| 6 | Contract execution | Legal + Client | Signed contract |
| 7 | Deposit payment | Finance | Deposit received |
| 8 | Access inventory | DevOps | List of all accounts, credentials, secrets |
| 9 | Access transfer | Client → Hary | Client invites Hary (least privilege) |
| 10 | Assessment & remediation | Engineers | Security scan, dependency review, performance baseline |
| 11 | Improvements / migration | Engineers | Build complete |
| 12 | Client acceptance testing (UAT) | Client | UAT sign-off |
| 13 | Final payment | Finance | Final payment received |
| 14 | Production deployment | DevOps | Live in production |
| 15 | Training & handover | PM + Trainer | Handover package delivered |
| 16 | Maintenance subscription | Sales | Retainer signed (Model B optional) |

### 3.2 What Hary Does NOT Do

- Does not take over client's domain or payment gateway ownership
- Does not hold plaintext client credentials
- Does not assume ownership of existing code without written IP transfer
- Does not promise to fix issues outside the agreed scope without a change request

### 3.3 Fees That Apply

| Fee Type | When Charged | Amount |
|---|---|---|
| Infrastructure audit | One-time, before work starts | Per pricing engine (audit fee) |
| Implementation fee | One-time, for improvements/migration | Per pricing engine |
| Deposit | At contract signing | % of implementation fee |
| Recurring monthly | From go-live | Hosting + support + maintenance (per package) |
| Credit toward implementation | Some audits offer credit | Ask about commerce platform audit credit |

### 3.4 What the Client Retains

- Domain name (already client-owned)
- Existing source code (client retains ownership; Hary does not claim IP)
- Payment gateway merchant account (client's KYC)
- All client data (exported and preserved during migration)

---

## 4. Scenario C: Existing Client, Renewal / Expansion / Maintenance

**Typical for:** Returning client with an active or recently completed project who wants more services, renewed maintenance, or expansion.

### 4.1 Client Journey

| Step | Action | Owner | Deliverable |
|---|---|---|---|
| 1 | Client contacts Hary (renewal, expansion, or new project) | Client | Enquiry via portal |
| 2 | Review of existing project & contracts | PM | Current state assessment |
| 3 | Discovery for new scope (if expansion) | PM + Tech lead | Requirements spec |
| 4 | Project estimation | Pricing engine | Estimate (new implementation or expansion fee) |
| 5 | Proposal generation | Sales | Proposal with implementation + recurring costs |
| 6 | Contract execution or amendment | Legal + Client | Signed contract / addendum |
| 7 | Deposit payment (if new scope) | Finance | Deposit received |
| 8 | Implementation | Engineers | Build complete |
| 9 | Client acceptance testing (UAT) | Client | UAT sign-off |
| 10 | Final payment | Finance | Final payment received |
| 11 | Production deployment | DevOps | Live in production |
| 11 | Maintenance subscription renewal | Sales | Retainer renewed |
| 12 | Handover of new deliverables | PM | Updated handover package |

### 4.2 Fee Types for Existing Clients

| Fee Type | When Charged | Amount |
|---|---|---|
| Renewal fee | Annual, for maintenance/SaaS | Per maintenance package |
| Expansion implementation fee | One-time, for new scope | Per pricing engine |
| Deposit | At contract signing (expansion) | % of implementation fee |
| Recurring monthly | Ongoing | Hosting + support + maintenance |
| Annual renewal | Year 1+ | Domain + SSL + software licences |
| Usage-based | Monthly | AI tokens, automation runs, messages (per plan limits) |

### 4.3 What Stays the Same

- Domain name remains client-owned
- Source code repository remains client-owned
- Payment gateway remains client's merchant account
- All existing documentation and handover package remain valid
- Client data remains client's property

### 4.4 Returning Client Benefits

- Faster onboarding (infrastructure already exists, access already established)
- Known context (no re-discovery of business)
- Priority scheduling for existing clients
- Possible credit toward implementation (some audits offer credit)

---

## 5. Scenario D: Existing Client — End / Cancel / Finalise

**Typical for:** Client ending a contract, cancelling maintenance, moving to another developer, or discontinuing a service.

### 5.1 Client Journey

| Step | Action | Owner | Timeline |
|---|---|---|---|
| 1 | Client submits cancellation / exit notice | Client | Per contract notice period |
| 2 | Exit interview & reason capture | PM | Documented |
| 3 | Final invoice & settlement | Finance | Final payment received |
| 4 | Final handover package | PM | Delivered within 14 days |
| 5 | Credential rotation | DevOps | Client rotates credentials |
| 6 | Data export | DevOps | Client data exported in standard formats |
| 7 | Infrastructure transfer | DevOps | To client account or new provider |
| 8 | DNS handover | DevOps | DNS pointed to new provider |
| 9 | Hary access revoked | Client | Hary access removed |
| 10 | Account closure | Finance | Final invoice paid, account closed |
| 11 | Post-exit support window | Hary | Per contract (e.g., 30 days) |

### 5.2 What the Client Receives at Exit

| Item | Format | Timeline |
|---|---|---|
| Full handover package | Source code, DB schema, API docs, deployment guide, env template, testing docs, architecture, user manual, admin manual, infra inventory, backup/restore instructions, dependency inventory | Within 14 days |
| Credential handover | Time-limited access, then client rotates | Within 7 days |
| Data export | Standard formats (CSV, JSON, SQL dump) | Within 7 days |
| Infrastructure transfer | To client's account or new provider | Within 14 days |
| DNS handover | DNS records transferred | Within 7 days |

### 5.3 What Hary Does at Exit

- Revokes all access to client systems within 7 days
- Deletes local copies of client code and credentials
- Logs all revocation actions
- Does not retain client data beyond contract terms
- Does not prevent client from moving to another developer

### 5.4 What the Client Can Do After Exit

- Hire any developer to continue work
- Move infrastructure to any provider
- Use exported data and documentation freely
- No dependency on Hary for ongoing operation (Full IP Transfer)

---

## 6. Fast Onboarding & Offboarding

### 6.1 Fast Onboarding (New Client)

To get clients onboarded faster:

| Accelerator | How It Works | Time Saved |
|---|---|---|
| Pre-filled pricing configurator | Client configures project online before discovery | 3–5 days |
| Paid discovery option | Complex scopes priced upfront, no ambiguity | 1–2 weeks |
| Standard SOW template | Pre-built templates per service category | 1 week |
| Pre-approved access tiers | Viewer/Developer/Admin templates ready | 2–3 days |
| Automated proposal generation | Proposal generated from pricing engine | 2–3 days |
| Parallel workstreams | Discovery + infrastructure setup in parallel | 1 week |

### 6.2 Fast Offboarding (Existing Client)

To end engagements faster:

| Accelerator | How It Works | Time Saved |
|---|---|---|
| Pre-built handover package | Template-based, populated during project | 1 week |
| Credential rotation procedure | Documented, secure, timed | 2–3 days |
| Data export templates | Standard formats ready | 2–3 days |
| Access revocation checklist | Checklist-driven, logged | 1 day |
| Exit notice period | Defined in contract (e.g., 30 days) | Predictable timeline |

### 6.3 Returning Client Accelerator

| Accelerator | How It Works |
|---|---|
| Existing infrastructure already in place | No new account setup needed |
| Known context | No re-discovery of business |
| Existing access already granted | No new invitations needed |
| Previous handover package available | Reference documentation already exists |
| Priority scheduling | Existing clients get priority booking |

---

## 7. Fee Summary Across Scenarios

| Fee Type | New Client (New) | New Client (Existing Infra) | Existing Client (Renewal/Expansion) | Existing Client (Exit) |
|---|---|---|---|---|
| Implementation fee | Yes (full) | Yes (improvements/migration) | Yes (expansion only) | No |
| Discovery fee | Optional (complex) | Yes (audit) | Optional (new scope) | No |
| Deposit | Yes | Yes | Yes (expansion) | No |
| Recurring monthly | From go-live | From go-live | Continues | Stops at exit |
| Annual renewal | Year 1+ | Year 1+ | Continues | Stops at exit |
| Usage-based | Monthly | Monthly | Monthly | Stops at exit |
| Handover fee | Included | Included | Included (new scope) | Included |

---

## 8. Decision Matrix: Which Scenario Applies?

| Client Situation | Recommended Scenario | Entry Point |
|---|---|---|
| First time working with Hary, no existing systems | Scenario A: New implementation | Pricing configurator |
| First time working with Hary, has existing domain/hosting/code | Scenario B: Existing infrastructure | Pricing configurator + audit |
| Already worked with Hary, wants more services | Scenario C: Renewal / expansion | Contact sales |
| Already worked with Hary, wants to leave | Scenario D: End / cancel / finalise | Submit exit notice |

---

## 9. Assumptions Requiring Validation

- Notice period length for exit (suggested 30 days) to be confirmed in contract
- Deposit percentage for new vs. returning clients to be confirmed
- Credit toward implementation for audits to be confirmed per engagement
- Whether returning clients get discounted implementation fees to be confirmed
