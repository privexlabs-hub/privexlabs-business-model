# Handover Audience Matrix — Hary

**Document ID:** DOC-OWN-005  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Technical Project Manager

---

## 1. Purpose

Not every handover recipient needs the same information. A business owner needs to know who to call and what they own; a developer needs repositories, APIs, and environments; an infrastructure manager needs credentials, DNS, and monitoring; non-technical staff need user guides and support contacts.

This document defines what documentation each audience receives, in what format, and at what level of detail.

## 2. Audience Definitions

| Audience | Who They Are | Primary Concern |
|---|---|---|
| **Business Owner** | CEO, founder, operations lead | "Do I own my assets? Who do I call if it breaks? What am I paying for?" |
| **Technical Staff / Developer** | In-house dev team, agency | "Where is the code? How do I deploy? What APIs exist? What are the credentials?" |
| **Infrastructure Manager** | IT manager, DevOps lead, sysadmin | "Where is it hosted? How is it monitored? What are the backup and DR procedures? Who is the cloud account owner?" |
| **Non-Technical Staff** | Office manager, support team, content editor | "How do I use the system? Who do I contact for help? Where is the user guide?" |
| **Student / Community Member** | Course enrollee, kit buyer | "How do I access my code/course? What do I own? Who do I contact for support?" |

## 3. Handover Package by Audience

### 3.1 Business Owner (Executive Summary + Operational Dashboard)

| Item | Format | Detail Level | Owner |
|---|---|---|---|
| Ownership summary | One-page document | What the client owns vs. what Hary manages | PM |
| Key contacts | Contact card | Hary PM, tech lead, support, hosting provider | PM |
| Recurring costs | Simple table | Monthly/annual costs, currency, next billing date | Finance |
| Support contacts | Contact card | Support email, phone, response targets | PM |
| Renewal dates | Calendar | Domain, SSL, hosting, maintenance, community | PM |
| "Break glass" access | Credential vault | Emergency credentials for critical accounts | Client (holds) |
| Exit instructions | One-page document | How to migrate away from Hary | PM |

### 3.2 Technical Staff / Developer (Technical Handover)

| Item | Format | Detail Level | Owner |
|---|---|---|---|
| Source code repository | GitHub repo access | Full commit history, branches, tags | Tech lead |
| API documentation | OpenAPI / Swagger / markdown | Endpoints, auth, request/response examples | Tech lead |
| Environment variables | .env.example (no secrets) | Variable names, descriptions, required/optional | Tech lead |
| Deployment guide | Markdown | Step-by-step deploy, rollback, CI/CD | DevOps |
| Database schema | SQL / ER diagram / Prisma schema | Tables, relationships, indexes | Tech lead |
| Testing documentation | Markdown | How to run tests, test accounts, coverage | QA |
| Technical architecture | Diagram + markdown | System diagram, tech stack, third-party deps | Tech lead |
| Infrastructure inventory | Spreadsheet | Domains, servers, databases, storage, SSL, providers | DevOps |
| Dependency inventory | SBOM / lockfile | Libraries, versions, licenses | Tech lead |

### 3.3 Infrastructure Manager (Infrastructure Runbook)

| Item | Format | Detail Level | Owner |
|---|---|---|---|
| Cloud account access | Invite + documentation | Account owner, region, billing contact | DevOps |
| DNS records | Zone file export | A, CNAME, MX, TXT, NS records | DevOps |
| SSL certificates | Certificate inventory | Issuer, expiry, renewal process | DevOps |
| Server inventory | List | Instance type, OS, IP, purpose | DevOps |
| Database inventory | List | Engine, version, size, backup schedule | DevOps |
| Monitoring setup | Dashboard link | What is monitored, alert thresholds | DevOps |
| Backup configuration | Runbook | Frequency, retention, restore procedure | DevOps |
| Security groups | List | Inbound/outbound rules, allowlists | DevOps |
| Incident runbook | Markdown | P1/P2/P3/P4 definitions, response targets, contacts | DevOps |

### 3.4 Non-Technical Staff (User Guide + Support)

| Item | Format | Detail Level | Owner |
|---|---|---|---|
| User manual | PDF / web guide | How to use the system, step-by-step | PM / Trainer |
| Admin manual | PDF / web guide | How to manage users, content, settings | PM / Trainer |
| Training session | Video call / recording | Walkthrough of core features | Trainer |
| Support contacts | Contact card | Support email, hours, response targets | PM |
| FAQ | Document | Common questions and answers | PM |
| "Who to call" card | One-page | Emergency vs. routine contacts | PM |

### 3.5 Student / Community Member (Education Access)

| Item | Format | Detail Level | Owner |
|---|---|---|---|
| Course access | LMS login | Course modules, assignments, certificates | Education coordinator |
| Code repository | GitHub invite or ZIP | Repo access or download link | Education coordinator |
| Community access | Platform invite | Community platform, roadmaps, peer support | Community manager |
| Kit download | Secure link | Download link, expiry, licence terms | Education coordinator |
| Certificate | PDF download | Certificate of completion | Education coordinator |
| Support contact | Contact card | Education coordinator email | Education coordinator |

---

## 4. Handover Delivery Checklist

Before handover is considered complete:

| Check | Owner | Verified By |
|---|---|---|
| All audience-appropriate documents delivered | PM | Client acknowledges receipt |
| Repository access transferred (client owns) | Tech lead | Client confirms access |
| Credentials rotated / secure transfer complete | DevOps | Client confirms new credentials work |
| DNS/domain access confirmed | DevOps | Client can log into registrar |
| Cloud hosting access confirmed | DevOps | Client can log into cloud console |
| Payment gateway access confirmed | Client | Client can log into merchant dashboard |
| Backup restoration tested | DevOps | Restore test passed |
| Monitoring access granted | DevOps | Client can view dashboards |
| Support contacts provided | PM | Client has contact list |
| "What happens next" explained | PM | Client understands next steps |

---

## 5. Handover Timeline

| Phase | Timing | Owner | Deliverable |
|---|---|---|---|
| Pre-handover planning | 2 weeks before contract end | PM | Handover plan agreed |
| Repository transfer | Week 1 | Tech lead | Client has repo access |
| Credential rotation | Week 1 | DevOps | Client has new credentials |
| Documentation delivery | Week 1–2 | PM | All audience-appropriate docs |
| Infrastructure transfer | Week 2–3 | DevOps | Client has cloud/DNS access |
| Training session | Week 2 | Trainer | Staff trained |
| Final validation | Week 4 | PM + Client | Handover sign-off |
| Hary access revoked | Week 4 | Client | Hary access removed |
| Post-handover support | 30 days (per contract) | Hary | Support window active |

---

## 6. What Documents Must Follow Each Handover

| Document | Business Owner | Technical Staff | Infrastructure Manager | Non-Technical Staff | Student |
|---|---|---|---|---|---|
| Ownership summary | Required | Optional | Optional | Optional | Optional |
| Source code access | Optional | Required | Optional | Optional | Required (if purchased) |
| API documentation | Optional | Required | Optional | Optional | Optional |
| Deployment guide | Optional | Required | Optional | Optional | Optional |
| Infrastructure inventory | Optional | Optional | Required | Optional | Optional |
| DNS/SSL records | Optional | Optional | Required | Optional | Optional |
| Monitoring dashboards | Optional | Optional | Required | Optional | Optional |
| Backup/restore runbook | Optional | Optional | Required | Optional | Optional |
| User manual | Optional | Optional | Optional | Required | Optional |
| Admin manual | Optional | Optional | Optional | Required | Optional |
| Training session | Optional | Optional | Optional | Required | Required (education) |
| Support contacts | Required | Required | Required | Required | Required |
| Renewal calendar | Required | Optional | Optional | Optional | Optional |
| Exit/migration plan | Required | Optional | Required | Optional | Optional |

---

## 7. Assumptions Requiring Validation

- Client technical literacy level to be assessed at kickoff
- Preferred documentation format (PDF, web, video) to be confirmed
- Training session duration and attendees to be confirmed
- Whether client wants a dedicated Slack/Teams channel for support
