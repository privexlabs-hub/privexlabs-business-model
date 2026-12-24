# Market Research Report — Privex Labs

**Document ID:** DOC-RES-001  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Financial & Pricing Analyst  
**Research date:** 2026-12-24  
**Markets covered:** Nigeria (primary), international benchmarks (secondary)

---

## 1. Research Methodology

Prices below were collected from published competitor and supplier sources via web research on 2026-12-24. Four categories are strictly distinguished:

- **A. Competitor selling prices** — what Nigerian/African agencies charge clients
- **B. Infrastructure supplier costs** — what cloud/AI providers charge the company
- **C. Internal delivery costs** — company labour and overhead (assumptions, to be validated internally)
- **D. Final customer selling prices** — the company's market-facing prices (derived, configurable)

No prices were invented. Where exact information could not be established, the assumption is flagged and marked "requires validation."

All prices are estimates, not guaranteed quotations, and must be re-validated quarterly.

## 2. Nigerian Website Development Pricing (Competitor Selling Prices — Category A)

Source: Nexoris Technologies (2026), ProWeb Nigeria (2025), Raspib Technology (2026), Metrohyp, Ion Codex, Maleek Studios, Hilformation.

| Website type | Approach | Build cost (NGN) | Year 1 running (NGN) | Timeline | Source |
|---|---|---|---|---|---|
| Basic business site (3–5 pages) | WordPress / template | ₦100,000 – ₦500,000 | ₦80,000 – ₦200,000 | 1–2 weeks | Nexoris, ProWeb |
| Stock-theme WordPress | WordPress | ₦150,000 – ₦300,000 | — | 2 weeks | Ion Codex |
| Premium-theme WordPress | WordPress | ₦400,000 – ₦800,000 | — | — | Ion Codex |
| Custom WordPress (bespoke theme) | WordPress | ₦800,000 – ₦1,500,000 | — | 6–8 weeks | Ion Codex |
| Mid corporate site (10–20 pages) | WordPress + custom | ₦500,000 – ₦1,500,000 | ₦150,000 – ₦400,000 | — | Nexoris |
| Custom Next.js marketing site | Next.js/React | ₦1,500,000 – ₦4,000,000 | ₦300,000 – ₦600,000 | 4–12 weeks | Nexoris, Raspib |
| WooCommerce store | WordPress | ₦600,000 – ₦1,500,000 | ₦300,000 – ₦800,000 | 4–8 weeks | Raspib, Nexoris |
| Custom e-commerce platform | Next.js + Node | ₦2,000,000 – ₦10,000,000+ | — | 12–24 weeks | Raspib |
| Custom web application / platform | Custom full-stack | ₦2,500,000 – ₦20,000,000+ | ₦500,000 – ₦2,000,000+ | — | Nexoris |
| Metrohyp Starter (5-page) | Next.js/React | ₦99,000 | incl. 1yr hosting+SSL | — | Metrohyp |
| Metrohyp Professional (10-page) | Next.js/React | ₦199,000 | incl. hosting+SSL | — | Metrohyp |
| Metrohyp eCommerce | Next.js/React | ₦349,000 | incl. hosting+SSL | — | Metrohyp |

**Observation:** A functional website in Nigeria can be procured for as low as ₦99,000–₦300,000 (template/low-cost) and as high as ₦20,000,000+ (custom platform). Privex Labs should position above the lowest tier, competing on engineering quality, transparency, and long-term support — not on being the cheapest build.

## 3. AI Chatbot & AI Agent Pricing (Nigeria — Category A)

Source: Nexoris Technologies (Sep 2026), Lines Tech (Apr 2026), LinkedIn/Auxilum (Oct 2026), HarzoTech (Oct 2026).

| AI product | Cost range (NGN) | Notes |
|---|---|---|
| Rule-based / menu chatbot | ₦300,000 – ₦1,500,000 | Fallback tier, often bundled |
| AI chatbot (natural-language Q&A) | ₦1,500,000 – ~₦5,000,000+ | Build vs buy decision |
| AI agent (tool-using, CRM-connected) | Higher end of above | Depends on integrations |
| Complex AI-enabled solution | ₦50,000,000 – ₦100,000,000+ | Enterprise/complex (LinkedIn) |

**Observation:** AI chatbot development in Nigeria ranges widely. Privex Labs should price at the credible mid-tier with transparent discovery, architecture, and recurring usage costs disclosed up front.

## 4. Custom Software Development Pricing (Nigeria — Category A)

Source: Meltech (Oct 2026), Tekora (Oct 2026), NachamTNS (Nov 2026), Nexoris (Sep 2026), Artezio (global, Nov 2025).

- Simple custom tools: from ~₦2,000,000
- Mid complexity (CRM, ERP, management systems): ₦5,000,000 – ₦15,000,000
- Enterprise platforms: ₦20,000,000 – ₦50,000,000+
- Global benchmark (Artezio): average project $75,000–$250,000; range $10,000–several million

**Observation:** Custom software pricing in Nigeria is scope-driven. Privex Labs must scope via discovery before quotation; no fixed price without requirements.

## 5. Infrastructure Supplier Costs (Category B — Published)

### AI / model inference
Source: Cloudflare Workers AI pricing page (2026-12-24).

| Model | Input (per 1M tokens) | Output (per 1M tokens) |
|---|---|---|
| Llama 3.1 8B Instruct FP8 | $0.152 | $0.287 |
| Llama 3.2 3B Instruct | $0.051 | $0.335 |
| Llama 3.2 1B Instruct | $0.027 | — |
| Llama 3.3 70B Instruct FP8 fast | $0.293 | $2.253 |
| Cloudflare free tier | 10,000 neurons/day | — |

Source: OpenAI API pricing (researched 2026-12-24).

| Model | Input (per 1M tokens) | Output (per 1M tokens) |
|---|---|---|
| GPT-4o | $2.50 | $10.00 |

### Cloud hosting (general benchmarks, to be re-verified per provider at deployment)
- DigitalOcean Droplets: from $4–$6/month (basic), per-second billing effective 2026-01-01
- Hetzner Cloud: competitive European pricing, suitable for non-Nigeria-resident workloads
- AWS EC2 / GCP / Azure: usage-based, highest at low utilization, enterprise discounts at scale
- Vercel: Hobby (free), Pro ($20/user/month), Enterprise (custom)
- Cloudflare: Workers AI + Pages + R2 + KV suitable for edge AI apps

### Messaging (WhatsApp Business Platform)
Source: Meta for Developers / WhatsApp Business pricing (researched 2026-12-24).

- Conversation-based pricing: charged per 24-hour session by message category (marketing, utility, authentication, service) and customer country
- Moving to per-message pricing from July 2025 (per Meta announcement)
- Nigeria-specific rates vary by category; exact per-conversation rates must be pulled from Meta's pricing page at quote time

**Assumption:** Exact WhatsApp Nigeria per-conversation rates require validation against the live Meta pricing page before customer-facing publication.

## 6. Research Gaps & Items Requiring Validation

| Item | Status | Required action |
|---|---|---|
| Exact WhatsApp Business Platform Nigeria per-conversation rates | ❌ Not established | Pull from developers.facebook.com/whatsapp/pricing at quote time |
| Hetzner/DigitalOcean/AWS Nigeria-region or nearest-region pricing | ⚠️ Partial | Confirm Lagos/London region instance pricing at deployment |
| Nigerian developer day rates (internal delivery cost) | ❌ Not established | Internal HR/finance validation |
| Domain .ng / .com.ng registrar pricing | ❌ Not established | Confirm with Nigerian registrar |
| SMS gateway pricing for Nigeria (OTP/notification) | ❌ Not established | Validate with local provider |
| OpenAI / Anthropic / Google volume discounts | ⚠️ Partial | Confirm at committed usage tiers |

## 7. How Prices Are Used in This Platform

- Category A (competitor prices) informs **market-facing starting prices** but is never hardcoded permanently
- Category B (supplier costs) informs **infrastructure pass-through charges** and is stored in a date-versioned pricing assumptions database
- Category C (internal costs) is maintained internally and not published
- Category D (final prices) is configured by the admin and displayed to customers as estimates

See `/docs/research/pricing-assumptions.md` for the editable assumptions database.
