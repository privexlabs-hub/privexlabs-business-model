# Client Firing & Exit Policy — Privex Labs

**Document ID:** DOC-OPS-015  
**Version:** 1.0  
**Status:** Draft  
**Owner:** Operations Lead  
**Audience:** Internal team only (PM, Sales, Finance, Leadership)

---

## 1. Purpose

Just because a client is willing to pay does not mean Privex Labs is willing to accept them. This document defines when and how Privex Labs fires a client, exits a troublesome engagement, and protects team mental bandwidth. The goal is to remove toxic clients quickly, professionally, and with a proper exit strategy — while rewarding clients who are easy to work with.

---

## 2. When to Fire a Client

A client is flagged for firing when they meet one or more of the following:

| Trigger | Description | Evidence Required |
|---|---|---|
| Code of conduct violation | Abuse, harassment, discrimination, threats | Screenshots, emails, call logs |
| Chronic non-payment | Invoices unpaid past 14 days | Finance records, reminder logs |
| Scope abuse | Repeated work outside contract without approval | Change log, time records |
| Communication toxicity | Constant criticism, urgency, demands outside scope | Communication log |
| Decision paralysis | Indecisiveness that blocks progress for 10+ business days | Meeting notes, emails |
| Threatening behavior | Legal threats without basis, extortion attempts | Legal team review |
| Team burnout risk | Multiple team members request removal | PM escalation |

**Internal rule:** One incident is a warning. Two incidents is a review. Three incidents is termination.

---

## 3. The Firing Process

### Step 1: Documentation (Days 1–3)

- PM compiles evidence log: all communications, unpaid invoices, scope violations, team escalations
- Finance confirms payment status
- Leadership reviews and approves termination

### Step 2: Warning (Optional, Day 4)

For non-toxic but problematic clients (White Glove behavior without code of conduct violation), send a formal warning:

> "We've observed [specific issues]. To continue working together, we require [specific changes: paid revisions, scheduled meetings only, deposit for all changes]. If these are not met within 7 days, we will terminate the engagement per our exit policy."

### Step 3: Termination Notice (Day 5–7)

Send formal termination notice:

> "Privex Labs is terminating the engagement effective [date]. Per our contract, [notice period] applies. Final invoice will be issued for work completed. Handover package will be delivered within 14 days of final payment."

### Step 4: Final Settlement

| Action | Owner | Timeline |
|---|---|---|
| Final invoice issued | Finance | Within 3 days of notice |
| Final payment received | Finance | Before handover |
| Final handover package | PM | Within 14 days of final payment |
| Credential rotation | DevOps | Within 7 days |
| Data export | DevOps | Within 7 days |
| Infrastructure transfer | DevOps | Within 14 days |
| Access revoked | Client / DevOps | Within 7 days |
| Account closure | Finance | After final payment |
| Post-exit support | Privex Labs | 0 days (fired clients get no support window) |

### Step 5: Team Debrief

- PM logs the termination reason and lessons learned
- Client archetype is updated (White Glove if applicable)
- Team is informed so no one re-engages without leadership approval

---

## 4. Do Not Fire — Manage Instead

Some clients are difficult but salvageable. Apply management instead of firing:

| Situation | Action |
|---|---|
| Value Builder asking for discounts | Show upgrade path, hold pricing line |
| White Glove requesting unlimited revisions | Apply paid revision limits, scheduled meetings only |
| Elite with high expectations | Assign senior lead, formal acceptance criteria |
| Signature Client with changing preferences | Premium pricing, concierge contact, fast-track delivery |

**Internal rule:** Fire when the cost of serving exceeds the revenue by more than 2x, or when team mental health is at risk. Manage when the client pays well and just needs boundaries.

---

## 5. Rewarding Good Clients

Clients who are easy to work with receive benefits:

| Benefit | Qualification |
|---|---|
| Priority scheduling | Paid on time, no scope violations, respectful communication |
| Discount on renewal | 12+ months active, zero late payments, no change request abuse |
| Free audit credit | Referral that signs a contract |
| Beta access to new features | Long-term retainer client, positive feedback |
| Case study feature | Successful project, willing to provide testimonial |

**Internal rule:** Rewards are automatic based on behavior, not negotiated. This reinforces good client behavior without discussion.

---

## 6. Lead Generation & Pipeline Protection

Firing a client is easier when you have a pipeline. Privex Labs maintains constant lead flow:

| Source | Method | Owner | Frequency |
|---|---|---|---|
| Pricing configurator | Website visitors configure and enquire | Marketing | Continuous |
| Referrals | Satisfied Elite and Signature Clients | Sales | Ongoing |
| Outbound outreach | Targeted LinkedIn/email to Nigerian/African businesses | Sales | Weekly |
| Content marketing | Blog, case studies, social proof | Marketing | Weekly |
| Partnerships | Agencies, freelancers who refer overflow | BD | Monthly |

**Pipeline rule:** Never have fewer than 5 qualified leads in the pipeline. If pipeline drops below 5, pause firing decisions until it recovers.

---

## 7. Calendar & Meeting System

All client meetings are booked through a central calendar system. No ad-hoc calls.

| Meeting Type | Duration | Price | Who Can Book | Booking Lead Time |
|---|---|---|---|---|
| Discovery call | 30 min | Paid | Any client | 24 hours |
| Paid discovery | 2 hours | Paid | Value Builder, Elite | 48 hours |
| Consultancy | 1 hour | Paid | All archetypes | 24 hours |
| Audit debrief | 1 hour | Paid | All archetypes | 48 hours |
| Project kickoff | 1 hour | Included | Signed clients | 24 hours |
| Milestone review | 30 min | Included | Signed clients | 24 hours |
| Troubleshooting | 1 hour | Paid | Retainer clients | Same day (paid expedited) |
| Emergency call | 1 hour | 2x rate | VIP/retainer | Immediate (paid) |

**Calendar rules:**
- All meetings booked via scheduling link — no back-and-forth emails
- White Glove clients: async-first, meetings only if paid expedited
- Signature Client: priority booking, flexible rescheduling
- No meetings outside business hours unless paid emergency rate
- Blocker resolution: emergency call booked within 4 hours for retainer clients

---

## 8. Pipeline & Action Items — Anyone Can Continue

Every client engagement has a pipeline record that any team member can pick up:

| Field | Description | Location |
|---|---|---|
| Client name & archetype | Classification and contact info | CRM |
| Contract status | Signed, pending, expired | CRM |
| Payment status | Paid, pending, overdue | Finance |
| Current stage | Discovery, build, QA, UAT, handover, exit | Project board |
| Next action item | What happens next, who owns it, due date | Project board |
| Access inventory | All accounts, credentials, secrets | DOC-OWN-006 |
| Handover package status | Draft, ready, delivered | PM |
| Archetype-specific notes | Value Builder upgrade path, White Glove boundaries | CRM |
| Blockers | What's blocking progress, how to unblock | Project board |
| Resources | Designs, docs, repo links, credentials | Shared drive |

**Internal rule:** Any team member can open a client's pipeline record and know exactly where things stand, what to do next, and who to contact. No tribal knowledge.

---

## 9. Communication Templates

### Termination notice (code of conduct violation)

> "Dear [Client Name], Privex Labs is terminating our engagement effective immediately due to [specific reason]. Per our contract, all work stops. Final invoice for completed work will be issued. Upon payment, your handover package will be delivered within 14 days. We will not be able to continue working together."

### Termination notice (chronic non-payment)

> "Dear [Client Name], your invoices have been unpaid for [X] days despite reminders. Per our contract, Privex Labs is suspending all work and terminating the engagement. Final invoice will include all outstanding amounts. Upon full payment, your handover package will be delivered within 14 days."

### Upgrade invitation (Value Builder)

> "Dear [Client Name], you're getting great value from your Starter plan. If you're ready for more — [specific upgrade benefits] — the Growth plan is available for ₦Y more per month. No pressure, just an option when you're ready."

---

## 10. Assumptions Requiring Validation

- Termination notice period to be confirmed in contract
- Payment overdue threshold (suggested 14 days) to be confirmed
- White Glove surcharge to be confirmed by leadership
- Pipeline minimum (suggested 5 qualified leads) to be confirmed
