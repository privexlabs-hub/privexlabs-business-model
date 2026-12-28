# Project Planning — Hary

**Document ID:** DOC-OPS-009  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Technical Project Manager

---

## 1. Purpose

Every Hary engagement runs on a written project plan. The plan translates the signed proposal into an executable roadmap with clear milestones, owners, acceptance criteria, and communication rhythms. It is the reference point for scope, schedule, budget, and quality decisions throughout the engagement.

## 2. Project Planning Phase

Planning occurs after contract signature and deposit, before design or development begins. Output: a **Project Plan** shared with the client and stored in the project repository.

## 3. Project Plan Contents

### 3.1 Executive Summary

- Project name, client, project manager, tech lead
- Business problem being solved
- High-level solution description
- Contract value, currency, payment schedule
- Target go-live date

### 3.2 Scope Baseline

Reference to the signed SOW (see DOC-OPS-008 scope management). Includes:
- In-scope deliverables
- Out-of-scope items
- Key assumptions and constraints

### 3.3 Milestone Schedule

| Milestone | Deliverable | Owner | Target Date | Acceptance Criteria | Status |
|---|---|---|---|---|---|
| Discovery complete | Requirements spec | PM | Date | Client signs off requirements | |
| Design approved | Wireframes + UI mockups | Designer | Date | Client approves designs | |
| MVP build complete | Core features implemented | Engineers | Date | Internal QA passed | |
| UAT start | Staging environment ready | DevOps | Date | Client access granted | |
| UAT sign-off | Client accepts deliverables | Client | Date | Written acceptance | |
| Production deployment | Live in production | DevOps | Date | Smoke tests pass | |
| Handover complete | Handover package delivered | PM | Date | Client acknowledges receipt | |

### 3.4 Resource Allocation

| Role | Name | Allocation | Responsibilities |
|---|---|---|---|
| Project Manager | Name | % | Coordination, client comms, risk tracking |
| Tech Lead | Name | % | Architecture, code review, deployment |
| Designer | Name | % | UI/UX, design approvals |
| Frontend Engineer | Name | % | Client-side implementation |
| Backend Engineer | Name | % | API, database, integrations |
| QA Engineer | Name | % | Testing, bug tracking |
| DevOps | Name | % | Hosting, CI/CD, monitoring |

### 3.5 Communication Plan

| Audience | Channel | Frequency | Owner |
|---|---|---|---|
| Client (day-to-day) | Client portal + email | As needed | PM |
| Client (status) | Weekly status report | Weekly | PM |
| Client (milestone review) | Video call | Per milestone | PM + Tech lead |
| Internal team | Standup | Daily (build phase) | Tech lead |
| Internal (retrospective) | Retrospective | Per milestone | PM |

### 3.6 Risk Register

| Risk | Likelihood | Impact | Mitigation | Owner | Status |
|---|---|---|---|---|---|
| Client content delayed | Medium | High | Content due date in SOW; weekly follow-up | PM | |
| Third-party API down | Low | High | Fallback design; monitor provider status | Tech lead | |
| Key person unavailable | Low | Medium | Cross-training; documentation | PM | |
| Scope creep | Medium | High | Change control process (DOC-OPS-008) | PM | |

### 3.7 Acceptance Criteria per Milestone

Each milestone must define:
- What constitutes "done"
- Who accepts it
- How acceptance is evidenced (screenshot, video, live URL, sign-off email)
- What happens if acceptance fails (rework scope, timeline impact)

### 3.8 Quality Gates

No milestone advances without:
- Internal QA passed
- Client acceptance (where client-facing)
- Documentation updated
- Change log current (if any changes occurred)

---

## 4. Planning Templates

Hary maintains the following templates (stored in the project template repository):

| Template | Purpose | Owner |
|---|---|---|
| SOW template | Define scope at contract signing | PM |
| Project plan template | Plan execution after contract | PM |
| Change request template | Scope change control | PM |
| Milestone acceptance template | Document client acceptance | PM + Client |
| Risk register template | Track and mitigate risks | PM |
| Communication plan template | Define comms cadence | PM |

---

## 5. Planning Integration with Other SOPs

| SOP | Integration Point |
|---|---|
| Project Delivery SOP (DOC-OPS-001) | Planning feeds the stage-gate workflow |
| Scope Management (DOC-OPS-008) | SOW and change control reference the plan |
| Maintenance SOP (DOC-OPS-002) | Post-go-live activities planned here |
| Client Handover (DOC-OPS-006) | Handover package contents planned here |
| Infrastructure Management (DOC-OWN-004) | Managed infrastructure scope planned here |

---

## 6. Assumptions Requiring Validation

- Planning tool (e.g., project management software) to be selected
- Weekly status report format to be agreed with client
- Milestone acceptance criteria to be defined per project type
