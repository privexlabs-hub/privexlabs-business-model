import Link from "next/link";
import { SectionTitle } from "@/components/ui";

export default function TeamOnboardingPage() {
  return (
    <div className="section max-w-5xl mx-auto">
      <SectionTitle
        title="Team Onboarding — Internal Reference"
        description="New to Privex Labs? This is your starting point. Learn where docs live, which doc to use when, how to onboard clients, and how to share the platform."
      />

      {/* Quick start */}
      <div className="card p-7 mb-16 lg:mb-24">
        <h3 className="heading-md mb-4">Your First Week</h3>
        <ol className="list-decimal list-inside space-y-3 text-brand-700 text-sm">
          <li>
            Read <strong>team-onboarding.md</strong> (this doc) — full read
          </li>
          <li>
            Read <strong>client-lifecycle.md</strong> — understand all 4 client scenarios
          </li>
          <li>
            Read <strong>project-delivery-sop.md</strong> — stage-gate workflow
          </li>
          <li>
            Read <strong>digital-asset-ownership-model.md</strong> — client owns assets
          </li>
          <li>
            Read <strong>documentation-standards.md</strong> — naming convention
          </li>
          <li>
            Browse the app at <code className="bg-brand-50 px-2 py-1 rounded text-brand-900 font-mono text-xs">localhost:3000</code> — walk through <code className="bg-brand-50 px-2 py-1 rounded text-brand-900 font-mono text-xs">/pricing</code>, <code className="bg-brand-50 px-2 py-1 rounded text-brand-900 font-mono text-xs">/services</code>, <code className="bg-brand-50 px-2 py-1 rounded text-brand-900 font-mono text-xs">/ownership/*</code>
          </li>
          <li>
            Review <code className="bg-brand-50 px-2 py-1 rounded text-brand-900 font-mono text-xs">app/lib/services.ts</code> and <code className="bg-brand-50 px-2 py-1 rounded text-brand-900 font-mono text-xs">app/lib/pricing.ts</code>
          </li>
          <li>Shadow a client onboarding call</li>
        </ol>
      </div>

      {/* Where docs live */}
      <SectionTitle title="Where Every Doc Lives" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16 lg:mb-24">
        <div className="space-y-4">
          <div className="card p-6">
            <h4 className="heading-sm mb-3">Operations SOPs</h4>
            <p className="text-xs text-brand-600 mb-3">`docs/operations/`</p>
            <ul className="space-y-1 text-brand-700 text-xs list-disc list-inside">
              <li>project-delivery-sop.md — end-to-end workflow</li>
              <li>client-lifecycle.md — new/existing/returning client scenarios</li>
              <li>client-onboarding-guide.md — step-by-step client onboarding</li>
              <li>scope-management.md — SOW, change control</li>
              <li>project-planning.md — milestones, resources, risk</li>
              <li>documentation-standards.md — naming, retention</li>
              <li>maintenance-sop.md — post-go-live support</li>
              <li>incident-response.md — when things break</li>
              <li>client-handover.md — handover package</li>
            </ul>
          </div>
          <div className="card p-6">
            <h4 className="heading-sm mb-3">Ownership Docs</h4>
            <p className="text-xs text-brand-600 mb-3">`docs/ownership/`</p>
            <ul className="space-y-1 text-brand-700 text-xs list-disc list-inside">
              <li>digital-asset-ownership-model.md — client owns assets</li>
              <li>infrastructure-management-model.md — Model B managed infra</li>
              <li>handover-audience-matrix.md — handover per audience</li>
              <li>infrastructure-access-framework.md — access tiers</li>
              <li>trust-credential-recovery-framework.md — trust model</li>
              <li>digital-asset-audit-framework.md — audit existing assets</li>
              <li>provider-management-guide.md — service providers</li>
            </ul>
          </div>
        </div>
        <div className="space-y-4">
          <div className="card p-6">
            <h4 className="heading-sm mb-3">Other Key Folders</h4>
            <p className="text-xs text-brand-600 mb-3">`docs/`</p>
            <ul className="space-y-1 text-brand-700 text-xs list-disc list-inside">
              <li>`pricing/` — pricing engine, fees, TCO</li>
              <li>`catalogue/` — service catalogue A–H</li>
              <li>`legal/` — contracts, SLAs, data protection</li>
              <li>`business/` — business model, revenue, markets</li>
              <li>`product/` — PRD, roadmap, user journeys</li>
              <li>`technical/` — architecture, API, deployment</li>
              <li>`research/` — market, competitors, benchmarks</li>
            </ul>
          </div>
          <div className="card p-6">
            <h4 className="heading-sm mb-3">App Code</h4>
            <p className="text-xs text-brand-600 mb-3">`app/`</p>
            <ul className="space-y-1 text-brand-700 text-xs list-disc list-inside">
              <li>`app/app/` — Next.js App Router pages</li>
              <li>`app/lib/services.ts` — service catalogue data</li>
              <li>`app/lib/pricing.ts` — pricing engine logic</li>
              <li>`app/components/` — UI components, navigation</li>
              <li>`app/public/` — assets</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Which doc when */}
      <SectionTitle title="Which Doc to Use, When" />
      <div className="card p-7 mb-16 lg:mb-24 overflow-x-auto">
        <table className="table w-full text-sm">
          <thead>
            <tr>
              <th className="thead text-left">Situation</th>
              <th className="thead text-left">Doc to Use</th>
              <th className="thead text-left">File</th>
              <th className="thead text-left">How to Communicate</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">New client enquiry</td>
              <td className="py-2 text-brand-700">Pricing configurator</td>
              <td className="py-2 text-brand-700">`/pricing`</td>
              <td className="py-2 text-brand-700">"Configure your project here"</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Client has existing infra</td>
              <td className="py-2 text-brand-700">Client lifecycle — Scenario B</td>
              <td className="py-2 text-brand-700">`docs/operations/client-lifecycle.md`</td>
              <td className="py-2 text-brand-700">"We'll audit your setup first"</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Scope change request</td>
              <td className="py-2 text-brand-700">Scope management</td>
              <td className="py-2 text-brand-700">`docs/operations/scope-management.md`</td>
              <td className="py-2 text-brand-700">"Here's our change control process"</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Project kickoff</td>
              <td className="py-2 text-brand-700">Project planning</td>
              <td className="py-2 text-brand-700">`docs/operations/project-planning.md`</td>
              <td className="py-2 text-brand-700">"Here's your project plan"</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Client wants managed infra</td>
              <td className="py-2 text-brand-700">Infrastructure management model</td>
              <td className="py-2 text-brand-700">`docs/ownership/infrastructure-management-model.md`</td>
              <td className="py-2 text-brand-700">"Here's Model B managed ops"</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Project handover</td>
              <td className="py-2 text-brand-700">Client handover + audience matrix</td>
              <td className="py-2 text-brand-700">`docs/operations/client-handover.md`</td>
              <td className="py-2 text-brand-700">"Here's your complete package"</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Client wants to leave</td>
              <td className="py-2 text-brand-700">Client lifecycle — Scenario D</td>
              <td className="py-2 text-brand-700">`docs/operations/client-lifecycle.md`</td>
              <td className="py-2 text-brand-700">"Here's our exit process"</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Creating a document</td>
              <td className="py-2 text-brand-700">Documentation standards</td>
              <td className="py-2 text-brand-700">`docs/operations/documentation-standards.md`</td>
              <td className="py-2 text-brand-700">Internal — follow naming convention</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Platform pages */}
      <SectionTitle title="Client-Facing App Pages to Share" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 lg:mb-24">
        {[
          { name: "Pricing", url: "/pricing", desc: "Project estimate" },
          { name: "Services", url: "/services", desc: "All 8 categories" },
          { name: "Ownership", url: "/ownership", desc: "Client owns assets" },
          { name: "Onboarding", url: "/ownership/onboarding", desc: "Step-by-step journey" },
          { name: "Access", url: "/ownership/access", desc: "Least-privilege tiers" },
          { name: "Trust", url: "/ownership/trust", desc: "Credential lifecycle" },
          { name: "Handover", url: "/ownership/handover", desc: "Exit package" },
          { name: "Client Lifecycle", url: "/ownership/client-lifecycle", desc: "New/existing/returning" },
        ].map((p, i) => (
          <div key={i} className="card p-5">
            <Link href={p.url} className="font-semibold text-brand-900 hover:text-brand-600 mb-1">
              {p.name}
            </Link>
            <span className="text-xs text-brand-600 block mb-2">{p.url}</span>
            <p className="text-brand-700 text-xs">{p.desc}</p>
          </div>
        ))}
      </div>

      {/* Client onboarding playbook summary */}
      <SectionTitle title="Client Onboarding — 4 Scenarios at a Glance" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16 lg:mb-24">
        {[
          {
            title: "A: New Client, New Implementation",
            desc: "Greenfield. Discovery → SOW → Build → Handover. Implementation fee + deposit + recurring monthly.",
          },
          {
            title: "B: New Client, Existing Infrastructure",
            desc: "Brownfield. Audit → Adopt → Build. Audit fee + implementation fee + deposit.",
          },
          {
            title: "C: Existing Client, Renewal / Expansion",
            desc: "Returning. Renewal fee + expansion fee + deposit. Priority scheduling.",
          },
          {
            title: "D: Existing Client, End / Cancel / Finalise",
            desc: "Exit. Handover package within 14 days. Access revoked within 7 days.",
          },
        ].map((s, i) => (
          <div key={i} className="card p-6 border-l-4 border-l-brand">
            <h4 className="heading-md mb-3">{s.title}</h4>
            <p className="text-brand-700 text-sm">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* What NOT to share */}
      <div className="card p-7 border border-brand-100 bg-brand-50 mb-16 lg:mb-24">
        <h4 className="heading-md mb-4">⚠️ What NOT to Share with Clients</h4>
        <ul className="space-y-2 text-brand-700 text-sm list-disc list-inside">
          <li>Internal pricing assumptions marked "Assumption"</li>
          <li>Plaintext credentials in any document</li>
          <li>Internal team discussions or SOP details</li>
          <li>Raw markdown files from `docs/` — extract client-safe content instead</li>
        </ul>
      </div>

      <div className="mt-24 lg:mt-32 text-center">
        <Link href="/pricing" className="inline-flex items-center gap-2 px-6 py-3 bg-brand text-white rounded-lg font-medium hover:bg-brand-600 transition-colors">
          Open Pricing Configurator →
        </Link>
      </div>
    </div>
  );
}
