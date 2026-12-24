# Revenue Model — Privex Labs

**Document ID:** DOC-REV-001  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** SaaS Business Model Strategist / Financial & Pricing Analyst

---

## 1. Revenue Mix (Target, 36-month view)

| Stream | Share of revenue | Billing | Nature |
|---|---|---|---|
| Custom development projects | 40% | One-time (milestone-based) | Implementation fee |
| Managed services & maintenance | 25% | Monthly recurring | Retainer |
| Hosting & infrastructure management | 15% | Monthly recurring | Pass-through + margin |
| AI engineering & model services | 10% | One-time + usage-based | Project + consumption |
| Proprietary SaaS subscriptions | 5% → 15% (grows) | Monthly/annual recurring | Subscription |
| Referral & partnership commissions | 3% | Collected revenue share | Commission |
| Consulting, audits, training | 2% | Hourly/daily | Advisory |

> **Target:** Recurring revenue (managed services + hosting + SaaS) should reach ≥40% of total revenue by month 24.

## 2. Pricing Methodologies Supported

The pricing engine supports all of the following, configurable per service:

1. **Fixed-price packages** — defined scope, set price
2. **Starting prices** — floor price, final quoted after discovery
3. **Custom quotations** — bespoke scope, sales-assigned price
4. **Hourly/daily consulting** — time & materials
5. **Milestone-based pricing** — payments tied to delivery gates
6. **Monthly subscriptions** — SaaS / retainer
7. **Annual subscriptions** — prepaid, usually discounted
8. **Usage-based pricing** — AI tokens, API calls, GPU hours, executions
9. **Per-user / per-seat pricing** — SaaS seat licences
10. **Per-agent pricing** — AI agent concurrency
11. **Per-workflow / per-integration pricing** — automation volume
12. **Infrastructure pass-through** — cloud bills recharged at cost + markup
13. **Hybrid pricing** — combination of above

## 3. Internal Costing Formula

**Selling price = Direct delivery cost ÷ (1 − Target gross margin)**

Direct costs include engineering labour, product design, project management, QA, infrastructure setup, third-party expenses, specialist contractors, research, and testing.

Operating overhead and tax considerations are added separately at company level, not baked into a single flat markup.

Target gross margins vary by service category (e.g., managed services higher margin than bespoke development). Margins are editable in the admin panel.

## 4. Revenue Recognition Principles

- Implementation fees recognized as milestones are delivered
- Recurring revenue recognized evenly over the subscription period
- Usage-based revenue recognized in the month of consumption
- Pass-through infrastructure shown separately; margin recognized on the markup only
- Commissions recognized on **collected** revenue, not quoted value; taxes, refunds, and pass-through expenses excluded unless agreement states otherwise

## 5. NGN / USD Handling

- Estimates support NGN, USD, and configurable currencies
- Exchange rates are date-versioned and stored with a timestamp
- Client selects billing currency at enquiry; proposal locks the rate at issue date
- All estimates labelled "estimate, not a guaranteed quotation"

## 6. Assumptions Requiring Validation

- 30–50% recurring revenue share within 24 months is a target, not a guaranteed outcome
- SaaS subscription revenue is projected at 5% of revenue in year 1, growing to 15% as proprietary products launch
- Hourly consulting rates and day rates require local competitor validation before publication
