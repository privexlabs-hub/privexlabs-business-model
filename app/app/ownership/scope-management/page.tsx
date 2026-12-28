import Link from "next/link";
import { SectionTitle, FeatureGrid, Button } from "@/components/ui";

export default function ScopeManagementPage() {
  return (
    <div className="section">
      <SectionTitle
        title="Scope Management & Change Control"
        description="Transparent scope definition, change control, and approval gates — so you never pay for surprises."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24 lg:mb-32">
        <div className="card p-7">
          <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent font-bold mb-4">📋</div>
          <h3 className="heading-md mb-3">Scope of Work (SOW)</h3>
          <p className="text-brand-700 text-sm leading-relaxed">
            Every project starts with a written SOW: deliverables, out-of-scope items, milestones, assumptions, and acceptance criteria.
          </p>
        </div>
        <div className="card p-7">
          <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent font-bold mb-4">🔒</div>
          <h3 className="heading-md mb-3">Scope Freeze Points</h3>
          <p className="text-brand-700 text-sm leading-relaxed">
            Scope is locked at discovery, design approval, development start, and UAT — changes after freeze require a change request.
          </p>
        </div>
        <div className="card p-7">
          <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent font-bold mb-4">📝</div>
          <h3 className="heading-md mb-3">Change Requests</h3>
          <p className="text-brand-700 text-sm leading-relaxed">
            Every scope change is logged, priced, and approved in writing before work begins. No silent scope expansion.
          </p>
        </div>
        <div className="card p-7">
          <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent font-bold mb-4">💰</div>
          <h3 className="heading-md mb-3">Change Pricing</h3>
          <p className="text-brand-700 text-sm leading-relaxed">
            Changes are priced as fixed price or time & materials — never absorbed into maintenance or billed silently.
          </p>
        </div>
        <div className="card p-7">
          <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent font-bold mb-4">✅</div>
          <h3 className="heading-md mb-3">Approval Gates</h3>
          <p className="text-brand-700 text-sm leading-relaxed">
            No change work begins without written client approval, updated schedule, and contract amendment if material.
          </p>
        </div>
        <div className="card p-7">
          <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent font-bold mb-4">📊</div>
          <h3 className="heading-md mb-3">Change Log</h3>
          <p className="text-brand-700 text-sm leading-relaxed">
            Full audit trail: who requested, what changed, impact, pricing, approval, and implementation date.
          </p>
        </div>
      </div>

      <SectionTitle title="Change Request Workflow" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-24 lg:mb-32">
        {[
          {
            n: "1",
            title: "Client submits request",
            d: "Via client portal, any time.",
          },
          {
            n: "2",
            title: "PM scopes impact",
            d: "Timeline, budget, risks, dependencies — 3 business days.",
          },
          {
            n: "3",
            title: "Pricing engine prices change",
            d: "Fixed price or time & materials.",
          },
          {
            n: "4",
            title: "Client approves or rejects",
            d: "Written approval within 5 business days.",
          },
          {
            n: "5",
            title: "Change scheduled & logged",
            d: "Contract amended if material; work begins only after approval.",
          },
          {
            n: "6",
            title: "Work delivered & billed",
            d: "Per milestone schedule and payment terms.",
          },
        ].map((s, i) => (
          <div key={i} className="flex gap-3">
            <span className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-white font-bold text-xs">
              {s.n}
            </span>
            <div>
              <div className="font-semibold text-brand-900">{s.title}</div>
              <div className="text-brand-700 text-sm">{s.d}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="card p-7 border border-brand-100 mb-24 lg:mb-32">
        <h4 className="heading-md mb-4">What Privex Labs Does Not Do</h4>
        <ul className="space-y-2 text-brand-700 text-sm list-disc list-inside">
          <li>No work begins on a change without written client approval</li>
          <li>No "we'll bill you later" scope additions</li>
          <li>No unpaid scope absorbed into maintenance contracts</li>
          <li>No silent scope expansion — all changes are visible in the change log</li>
        </ul>
      </div>

      <div className="mt-24 lg:mt-32 text-center">
        <Button asChild href="/pricing">
          Start a Project with Clear Scope
        </Button>
      </div>
    </div>
  );
}
