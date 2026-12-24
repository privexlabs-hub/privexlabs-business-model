# Pricing Assumptions Database — Privex Labs

**Document ID:** DOC-RES-004  
**Version:** 1.0  
**Status:** Draft — editable assumptions database  
**Owner:** Financial & Pricing Analyst  
**Last updated:** 2026-12-24

---

## 1. Purpose

This is the **single source of truth** for all pricing assumptions used by the pricing engine. Every value here is:

- Editable through the internal administration panel (no code change required)
- Date-versioned with an effective date
- Tagged with confidence level (Confirmed / Assumption / Requires validation)
- Stored with currency and source reference

Do not hardcode supplier pricing anywhere in the application. Read from this assumptions layer.

## 2. Currency Assumptions

| Assumption | Value | Currency | Effective date | Confidence | Source |
|---|---|---|---|---|---|
| Default NGN → USD exchange rate | 1,500 | NGN per USD | 2026-12-24 | Assumption | Requires validation |
| USD → NGN exchange rate | 1,500 | NGN per USD | 2026-12-24 | Assumption | Requires validation |
| Billing currencies supported | NGN, USD | — | 2026-12-24 | Confirmed | Business decision |

> The ₦1,500/$1 rate is a placeholder assumption. It must be replaced with a verified rate before any customer-facing estimate is issued.

## 3. Labour Rate Assumptions (NGN/day — internal delivery cost)

| Role | Day rate (NGN) | Confidence | Requires validation |
|---|---|---|---|
| Junior developer | 40,000 | Assumption | Yes |
| Mid developer | 75,000 | Assumption | Yes |
| Senior developer | 125,000 | Assumption | Yes |
| Product designer | 80,000 | Assumption | Yes |
| Project manager | 90,000 | Assumption | Yes |
| QA engineer | 60,000 | Assumption | Yes |
| AI/ML engineer | 150,000 | Assumption | Yes |
| DevOps engineer | 130,000 | Assumption | Yes |
| Cybersecurity auditor | 150,000 | Assumption | Yes |
| Technical writer | 50,000 | Assumption | Yes |

> These are internal costing rates, not customer billing rates. Selling price = cost ÷ (1 − margin).

## 4. Target Gross Margin by Service Category

| Category | Target gross margin | Confidence |
|---|---|---|
| Website development | 55% | Assumption |
| Custom software | 60% | Assumption |
| AI engineering | 65% | Assumption |
| Workflow automation | 60% | Assumption |
| Hosting & managed services | 70% | Assumption |
| SaaS subscriptions | 80% | Assumption |
| Consulting & audits | 75% | Assumption |

## 5. Infrastructure Markup Assumptions

| Item | Markup on supplier cost | Billing | Confidence |
|---|---|---|---|
| Hosting pass-through | 20% | Monthly | Assumption |
| Managed database pass-through | 20% | Monthly | Assumption |
| AI inference pass-through | 25% | Usage-based | Assumption |
| WhatsApp messaging pass-through | 20% | Usage-based | Assumption |
| Domain registration pass-through | 15% | Annual | Assumption |

## 6. Recurring Cost Assumptions (per month, NGN — starting point)

| Item | Small site | Mid site | Web app | SaaS platform | Confidence |
|---|---|---|---|---|---|
| Hosting | 25,000 | 75,000 | 150,000 | 300,000 | Assumption |
| Managed database | 0 | 30,000 | 60,000 | 120,000 | Assumption |
| Storage & backups | 10,000 | 25,000 | 50,000 | 100,000 | Assumption |
| Monitoring & alerts | 15,000 | 25,000 | 40,000 | 80,000 | Assumption |
| Security scanning | 10,000 | 20,000 | 40,000 | 60,000 | Assumption |
| Email delivery | 5,000 | 15,000 | 30,000 | 60,000 | Assumption |
| CDN | 5,000 | 10,000 | 20,000 | 40,000 | Assumption |

## 7. Maintenance Package Assumptions (monthly fee, NGN)

| Package | Fee (NGN/month) | Included hours | Response target | Confidence |
|---|---|---|---|---|
| Basic | 75,000 | 2 | 5 business days | Assumption |
| Standard | 150,000 | 5 | 3 business days | Assumption |
| Advanced | 300,000 | 12 | 1 business day | Assumption |
| Managed infrastructure | 100,000+ | — | 1 business day | Assumption |
| Enterprise | Custom | — | SLA-defined | Assumption |

## 8. AI Usage Assumptions (per month)

| Item | Small chatbot | Mid AI agent | Enterprise AI | Confidence |
|---|---|---|---|---|
| Model requests | 5,000 | 25,000 | 100,000 | Assumption |
| Token volume (input+output) | 1M | 10M | 100M | Assumption |
| Knowledge-base documents | 100 | 1,000 | 10,000 | Assumption |
| Concurrent agents | 1 | 5 | 25 | Assumption |

> Never promise unlimited AI usage. All AI plans have defined limits with overage rates.

## 9. Configuration Notes

- Add new assumptions by inserting rows; never delete historical rows (version by effective date)
- The admin pricing panel exposes: labour rates, margins, markups, recurring costs, maintenance fees, exchange rates
- Changes take effect on the next estimate generated after the effective date

## 10. Validation Checklist (before launch)

- [ ] Replace placeholder NGN/USD exchange rate with verified rate
- [ ] Validate internal labour rates with finance/HR
- [ ] Confirm supplier infrastructure pricing at deployment
- [ ] Confirm WhatsApp Nigeria per-conversation rates from Meta
- [ ] Set target margins with leadership approval
- [ ] Document every assumption's owner and review date
