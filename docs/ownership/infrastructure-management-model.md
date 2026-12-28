# Managed Infrastructure Model — Hary

**Document ID:** DOC-OWN-004  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** DevOps & Cloud Infrastructure Engineer

---

## 1. Purpose

Under **Model B (Company-managed infrastructure)**, Hary operates and maintains the client's cloud infrastructure end-to-end. The client owns the infrastructure (beneficial ownership) but Hary configures, secures, monitors, patches, backs up, and recovers it. This document defines the complete managed infrastructure offering.

## 2. What Hary Manages Under Model B

| Infrastructure Layer | What Hary Does | What the Client Does |
|---|---|---|
| Domain registration | Configure DNS, SSL, renewals (recharged at cost) | Own domain; approve changes |
| DNS records | Manage records, DNSSEC, failover config | Approve structural changes |
| SSL certificates | Procure, install, renew, monitor | Approve certificate type |
| Cloud hosting | Provision servers, databases, object storage, CDN | Approve budget; pay invoices (recharged) |
| Compute | OS selection, sizing, patching, hardening | Approve architecture |
| Databases | Managed DB setup, backups, performance tuning | Approve schema changes |
| Object storage | Bucket setup, lifecycle policies, access rules | Approve retention policy |
| CI/CD | Pipeline setup, deployment automation, rollback | Approve deployment windows |
| Monitoring | Uptime, error rate, latency alerts; dashboards | Review monthly reports |
| Backups | Schedule, retention, encryption, restore testing | Approve RPO/RTO targets |
| Security | WAF, firewall, IAM, secrets management, patching | Approve security policies |
| Incident response | Detect, contain, investigate, eradicate, recover | Be notified per SLA |
| Cost optimization | Rightsizing, reserved instances, cost alerts | Review monthly cost report |

## 3. Infrastructure Provisioning Workflow

| Step | Action | Tool | Owner | Timeline |
|---|---|---|---|---|
| 1 | Account setup (client creates, Hary invited) | Cloud console | Client | Day 1 |
| 2 | Infrastructure as Code (IaC) defined | Terraform / CloudFormation | Hary | Week 1 |
| 3 | Network (VPC, subnets, security groups) | Cloud console / IaC | Hary | Week 1 |
| 4 | Compute & database provisioning | Cloud console / IaC | Hary | Week 1–2 |
| 5 | SSL & DNS configuration | Registrar / DNS provider | Hary | Week 2 |
| 6 | CI/CD pipeline | GitHub Actions / GitLab CI | Hary | Week 2 |
| 7 | Monitoring & alerting | CloudWatch / Datadog / similar | Hary | Week 2 |
| 8 | Backup configuration & restore test | Cloud backup service | Hary | Week 2 |
| 9 | Security hardening & WAF | Cloud WAF / firewall | Hary | Week 2 |
| 10 | Handover to operations | Runbook delivered | Hary → Client | Week 2 |

## 4. Monitoring & Alerting

### 4.1 What Is Monitored

| Metric | Tool | Alert Threshold | Notification |
|---|---|---|---|
| Uptime | Pingdom / UptimeRobot | < 99.9% monthly | Immediate (page) |
| Error rate (5xx) | Application logs | > 1% over 5 min | Immediate (page) |
| Latency (p95) | APM | > 2 seconds over 10 min | Ticket |
| Disk usage | Cloud monitoring | > 80% | Ticket |
| CPU usage | Cloud monitoring | > 85% sustained | Ticket |
| Memory usage | Cloud monitoring | > 85% sustained | Ticket |
| Backup success | Backup logs | Any failure | Immediate (page) |
| SSL expiry | Certificate monitor | < 14 days | Ticket |

### 4.2 Alert Severity & Response

| Severity | Definition | Response Target | Resolution Target |
|---|---|---|---|
| P1 Critical | Production down / data loss | 1 hour | 4 hours |
| P2 High | Major feature impaired | 4 business hours | 1 business day |
| P3 Medium | Minor bug, workaround available | 1 business day | 3 business days |
| P4 Low | Cosmetic, non-urgent | 5 business days | 10 business days |

Response time = time to acknowledge and begin work. Resolution time = time to fully fix.

---

## 5. Patching & Security Maintenance

### 5.1 Patch Management

| Layer | Frequency | Process | Owner |
|---|---|---|---|
| OS security patches | Monthly | Test in staging → deploy to production | Hary |
| Application patches | Monthly | Test in staging → deploy to production | Hary |
| Container images | Weekly | Rebuild from patched base images | Hary |
| Dependency libraries | Quarterly | Vulnerability scan → update → test | Hary |
| Zero-day vulnerabilities | Immediate | Emergency patch procedure | Hary |

### 5.2 Security Controls

- **IAM:** Least privilege roles; no shared credentials; MFA required
- **Secrets:** Stored in secret manager (not in code or env files); rotated quarterly
- **Firewall:** Inbound restricted to required ports; outbound allowlisted
- **WAF:** Enabled for web applications; OWASP Top 10 rules active
- **Backup encryption:** At rest and in transit; keys rotated annually
- **Access review:** Quarterly review of all user accounts and permissions

---

## 6. Backup & Disaster Recovery

### 6.1 Backup Schedule

| Asset | Frequency | Retention | Storage |
|---|---|---|---|
| Application database | Daily | 30 days | Object storage (separate account/region) |
| Application files | Daily | 30 days | Object storage (separate account/region) |
| Infrastructure code | Per commit | Per Git retention | Git repository |
| System config | Weekly | 90 days | Object storage |

### 6.2 Recovery Objectives (Configurable per Client)

| Tier | RTO (target) | RPO (target) |
|---|---|---|
| Basic | 24 hours | 24 hours |
| Standard | 8 hours | 24 hours |
| Advanced | 4 hours | 24 hours |
| Enterprise | SLA-defined | SLA-defined |

Response target ≠ guaranteed recovery time.

### 6.3 Restore Testing

- Restoration tested **quarterly**
- Results documented and shared with client
- Failed tests remediated within 5 business days

---

## 7. Monthly Operations Report

Hary delivers a monthly report to the client containing:

| Section | Contents |
|---|---|
| Uptime | Percentage achieved vs. SLA target |
| Incidents | Count, severity, duration, root cause, actions taken |
| Patching | Patches applied, systems affected, compliance % |
| Backups | Jobs run, failures, restore test results |
| Security | Alerts, blocks, vulnerabilities found and remediated |
| Cost | Infrastructure spend vs. budget; optimization recommendations |
| Maintenance | Planned maintenance windows for next month |
| Recommendations | Rightsizing, security improvements, feature upgrades |

---

## 8. Incident Response (Managed Infrastructure)

Hary follows the incident response procedure (see DOC-OPS-003 incident response). For infrastructure incidents:

1. **Detection:** Monitoring alert or client report
2. **Classification:** Severity assigned by on-call engineer
3. **Containment:** Isolate affected system; prevent spread
4. **Investigation:** Root cause, impact scope
5. **Eradication:** Remove cause, patch vulnerability
6. **Recovery:** Restore service, verify
7. **Validation:** Testing confirms fix
8. **Client communication:** Status updates during incident; post-incident report within 5 business days

---

## 9. Exit & Migration (End of Model B Contract)

When the managed infrastructure contract ends:

| Step | Action | Owner | Timeline |
|---|---|---|---|
| 1 | Notice period served | Client | Per contract |
| 2 | Infrastructure inventory delivered | Hary | Week 1 of exit |
| 3 | Credentials rotated | Hary → Client | Week 1–2 |
| 4 | Data exported in standard formats | Hary | Week 2–3 |
| 5 | Infrastructure transferred to client account or new provider | Hary + Client | Week 3–4 |
| 6 | DNS handover | Hary → Client | Week 4 |
| 7 | Hary access revoked | Client | Week 4 |
| 8 | Support window (per contract) | Hary | 30 days post-exit |

---

## 10. Assumptions Requiring Validation

- Monitoring tool stack (CloudWatch, Datadog, etc.) to be selected per client
- Backup storage location and encryption key management to be confirmed
- SLA response/resolution targets to be defined per client contract
- Monthly report format and delivery date to be agreed
