# Scope Management & Change Control — Hary

**Document ID:** DOC-OPS-008  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Technical Project Manager

---

## 1. Purpose

Scope creep is the uncontrolled growth of project scope without corresponding adjustments to timeline, budget, or resources. It is one of the leading causes of project failure. This SOP defines how Hary defines, protects, and manages project scope — and how changes are priced, approved, and delivered without surprises for the client.

## 2. Scope Definition at Kickoff

Before any development begins, Hary and the client jointly agree on a **Scope of Work (SOW)**. The SOW is the single source of truth for what is and is not included.

### 2.1 What the SOW Must Include

| Element | Description |
|---|---|
| Project objectives | Business problem being solved and success criteria |
| In scope | Features, modules, integrations, pages, deliverables explicitly included |
| Out of scope | Items explicitly excluded to prevent ambiguity |
| Deliverables | Tangible outputs with acceptance criteria |
| Milestones | Key dates with associated deliverables |
| Timeline | Start date, major phase dates, target go-live |
| Budget | Total contract value, payment schedule, currency |
| Assumptions | Conditions assumed true (e.g., client provides content by date X) |
| Constraints | Fixed dates, budget caps, technology restrictions |
| Acceptance criteria | Measurable conditions for accepting each deliverable |
| Client responsibilities | Content, decisions, access, approvals the client must provide |
| Third-party dependencies | Payment gateway, email provider, domain registrar, etc. |

### 2.2 Scope Freeze Points

Scope is formally frozen at these points:

| Milestone | Scope Status | Effect |
|---|---|---|
| Discovery complete | Baseline scope documented | Changes after this require a change request |
| Design approved | Visual scope locked | UI changes after this are change requests |
| Development start | Functional scope locked | New features after this are change requests |
| UAT start | Release scope locked | Only defect fixes allowed |

---

## 3. Scope Creep Prevention

### 3.1 How Scope Creep Happens

| Cause | Example | Prevention |
|---|---|---|
| "Just one small thing" | Client asks for an extra field or page mid-build | Every request goes through change control |
| Unclear requirements | "Make it easy to use" without measurable criteria | Acceptance criteria defined and signed off |
| Implied features | Client assumes a feature is included when it is not | Explicit "out of scope" list in SOW |
| Stakeholder drift | New stakeholder introduces new requirements | Single client point of contact; all changes via PM |
| Gold plating | Engineers add features not requested | Build to spec; no unapproved additions |

### 3.2 Preventive Controls

- **Single point of contact:** All change requests flow through the client's designated contact; Hary's PM is the single point of contact on our side.
- **Written requirements:** No verbal scope changes. All requirements documented and signed off.
- **Out-of-scope register:** Maintained alongside the SOW; referenced during every change discussion.
- **Milestone gates:** No work begins on the next milestone until the current one is accepted.
- **Weekly scope review:** PM reviews scope burn against plan weekly with the client.

---

## 4. Change Request Process

When a client wants something outside the agreed scope:

### 4.1 Workflow

| Step | Action | Owner | Timeline |
|---|---|---|---|
| 1 | Client submits change request via client portal | Client | Anytime |
| 2 | PM logs change request, assigns ID | PM | Same business day |
| 3 | PM scopes impact: timeline, budget, risks, dependencies | PM + Tech lead | 3 business days |
| 4 | Pricing engine prices the change (fixed price or time & materials) | Pricing engine | With scoping |
| 5 | Proposal issued to client with revised timeline and cost | PM | Within 1 business day of pricing |
| 6 | Client approves or rejects in writing | Client | 5 business days |
| 7 | Approved change scheduled; change log updated; contract amended | PM + Legal | Before work starts |
| 8 | Work delivered and accepted; billed per payment terms | Engineering + PM | Per milestone schedule |

### 4.2 Change Request Fields

| Field | Description |
|---|---|
| Change ID | Unique identifier |
| Project ID | Related project |
| Date | Submission date |
| Requester | Who requested it |
| Description | What is being changed |
| Reason | Why the change is needed |
| Impact | Time, cost, risk, dependencies |
| Pricing | Fixed price or time & materials estimate |
| Timeline impact | Days/weeks added or removed |
| Status | Submitted / Quoted / Approved / Rejected / Implemented |
| Approver | Who approved it |
| Approval date | When approved |
| Implementation date | When delivered |

### 4.3 Change vs. New Work

| Change Request | New Work / New Project |
|---|---|
| Modifies an existing deliverable | Delivers something entirely new |
| Within same service category | Different service category |
| Priced as change order | Priced as new engagement |
| Amends current contract | Requires new contract |

---

## 5. Scope Change Approval Gates

No change work begins without:

- [ ] Written change request logged
- [ ] Impact assessment completed (time, cost, risk)
- [ ] Client written approval (email or portal)
- [ ] Contract amendment signed (if material)
- [ ] Schedule updated in project plan
- [ ] Team notified of new scope

---

## 6. What Hary Does Not Do

- No work begins on a change without written client approval
- No "we'll bill you later" scope additions
- No unpaid scope absorbed into maintenance contracts
- No silent scope expansion; all changes are visible in the change log

---

## 7. Assumptions Requiring Validation

- Change request review SLA (suggested 3 business days) to be confirmed
- Change approval authority matrix (who can approve what dollar amount)
- Whether change requests require deposit before work begins
