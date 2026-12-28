# Documentation Standards — Hary

**Document ID:** DOC-OPS-010  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Technical Project Manager

---

## 1. Purpose

Every Hary project produces documentation at every phase. This standard defines what documents must exist, when they are created, who owns them, where they are stored, and how they are reviewed. It ensures nothing is lost when team members change and that clients can always find what they need.

## 2. Document Storage

All project documents are stored in:

| Location | Contents | Access |
|---|---|---|
| Project repository (GitHub) | Code, README, .env.example, API docs, deployment guide | Client + Hary team |
| Project documentation folder | SOW, project plan, change log, meeting notes | Client + Hary team |
| Client portal | Invoices, proposals, contracts, support tickets | Client + Hary team |
| Secure vault | Credentials, API keys, secrets | Hary team only (client has emergency access) |

## 3. Documentation by Project Phase

### 3.1 Discovery Phase

| Document | Owner | Created By | Audience | Storage |
|---|---|---|---|---|
| Discovery notes | PM | PM | Internal + client | Project docs |
| Requirements specification | PM | PM + Tech lead | Client + team | Project docs |
| Technical feasibility | Tech lead | Tech lead | Internal + client | Project docs |
| Estimate | Pricing engine | Pricing engine | Client | Project docs |
| Proposal | Sales | Sales | Client | Client portal |

### 3.2 Design Phase

| Document | Owner | Created By | Audience | Storage |
|---|---|---|---|---|
| Wireframes | Designer | Designer | Client + team | Repo + project docs |
| UI mockups | Designer | Designer | Client + team | Repo + project docs |
| Design approval | Client | Client | Internal | Project docs |
| Information architecture | Designer | Designer | Team | Repo |

### 3.3 Development Phase

| Document | Owner | Created By | Audience | Storage |
|---|---|---|---|---|
| Technical architecture | Tech lead | Tech lead | Team + client | Repo + project docs |
| API documentation | Tech lead | Tech lead | Team + client | Repo |
| Database schema | Backend engineer | Backend engineer | Team | Repo |
| Environment template (.env.example) | DevOps | DevOps | Team + client | Repo (no secrets) |
| CI/CD configuration | DevOps | DevOps | Team | Repo |
| Change log | PM | PM | Client + team | Project docs |
| Daily standup notes | PM | PM | Internal | Project docs |

### 3.4 Testing Phase

| Document | Owner | Created By | Audience | Storage |
|---|---|---|---|---|
| Test plan | QA | QA | Team | Project docs |
| Test results | QA | QA | Team + client | Project docs |
| Bug log | QA | QA | Team | Project docs |
| UAT sign-off | Client | Client | Internal | Project docs |

### 3.5 Deployment Phase

| Document | Owner | Created By | Audience | Storage |
|---|---|---|---|---|
| Deployment guide | DevOps | DevOps | Team + client | Repo |
| Smoke test results | DevOps | DevOps | Team | Project docs |
| Production deployment record | DevOps | DevOps | Internal | Project docs |
| Go-live checklist | PM | PM | Client + team | Project docs |

### 3.6 Handover Phase

| Document | Owner | Created By | Audience | Storage |
|---|---|---|---|---|
| Handover package | PM | PM | Client | Client portal |
| User manual | PM / Trainer | PM / Trainer | Non-technical staff | Client portal |
| Admin manual | PM / Trainer | PM / Trainer | Non-technical staff | Client portal |
| Infrastructure inventory | DevOps | DevOps | Infrastructure manager | Client portal |
| Credential rotation log | DevOps | DevOps | Client | Secure vault |
| Access revocation log | PM | PM | Client | Project docs |

### 3.7 Maintenance Phase

| Document | Owner | Created By | Audience | Storage |
|---|---|---|---|---|
| Monthly service report | PM | PM | Client | Client portal |
| Patch compliance report | DevOps | DevOps | Client | Client portal |
| Backup test results | DevOps | DevOps | Client | Client portal |
| Incident reports | DevOps | DevOps | Client | Client portal |
| Renewal reminders | PM | PM | Client | Client portal |
| Security findings | Security | Security | Client | Client portal |

---

## 4. Document Naming Convention

```
[project-id]-[phase]-[document-name]-[version].[ext]
```

Example: `prj-001-discovery-requirements-spec-v1.2.pdf`

- **project-id:** Unique project identifier (e.g., prj-001)
- **phase:** discovery, design, development, testing, deployment, handover, maintenance
- **document-name:** Short, descriptive name (lowercase, hyphens)
- **version:** v1.0, v1.1, v2.0 (major.minor)

---

## 5. Document Review & Version Control

| Review Type | Frequency | Owner | Output |
|---|---|---|---|
| Internal review | Before client delivery | PM | Approved document |
| Client review | Per milestone | Client | Signed acceptance |
| Quarterly review | Every 3 months (maintenance) | PM | Updated documents |
| Annual review | Every 12 months | PM | Retired or updated documents |

Version control rules:
- Major version (v1.0 → v2.0): Significant content change
- Minor version (v1.0 → v1.1): Minor correction or addition
- Draft documents marked "DRAFT" until client approval
- Approved documents marked "APPROVED" with date and approver

---

## 6. Documentation Standards Checklist

Before any document is delivered to a client:

| Check | Verified By |
|---|---|
| Document uses approved naming convention | Creator |
| Document stored in correct location | Creator |
| No plaintext credentials in document | Creator + PM |
| Version number included | Creator |
| Date and author included | Creator |
| Audience-appropriate language | PM |
| Client has access (if client-facing) | PM |
| Backup exists | PM |

---

## 7. Documentation Retention

| Document Type | Retention Period | Owner |
|---|---|---|
| Project plans, SOWs, contracts | 7 years | PM |
| Invoices, payments | 7 years | Finance |
| Change logs | 3 years | PM |
| Incident reports | 3 years | DevOps |
| Backup test results | 3 years | DevOps |
| Security findings | 3 years | Security |
| Source code | Indefinite (client owns) | Client + Hary |
| Documentation | Indefinite (client owns) | Client + Hary |

---

## 8. Assumptions Requiring Validation

- Documentation repository location to be confirmed per client
- Preferred review cadence to be agreed at kickoff
- Whether client wants read-only or edit access to project docs
