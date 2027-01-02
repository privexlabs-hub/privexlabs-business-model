import Link from "next/link";
import { SectionTitle, Button } from "@/components/ui";

export default function SLAFrameworkPage() {
  return (
    <div className="section max-w-5xl mx-auto">
      <SectionTitle
        title="Service Level Framework — SLI, SLO, SLA"
        description="Every promise Privex Labs makes is measurable, time-bound, and accountable. Internal team reference + client-facing explanation."
      />

      {/* What SLI/SLO/SLA means */}
      <SectionTitle title="SLI, SLO, SLA — What Each Means" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16 lg:mb-24">
        {[
          {
            name: "SLI — Indicator",
            desc: "A measurable number about the service.",
            example: "Uptime %, first response time in minutes, defects per release.",
            owner: "Internal team",
            penalty: "No",
          },
          {
            name: "SLO — Objective",
            desc: "The target you set for that number.",
            example: "Uptime ≥ 99.5%, acknowledge tickets within 4 business hours.",
            owner: "Internal team",
            penalty: "No",
          },
          {
            name: "SLA — Agreement",
            desc: "A target with a penalty attached — a promise to the client.",
            example: "Uptime ≥ 99.5% or 5% service credit.",
            owner: "Client-facing contract",
            penalty: "Yes",
          },
        ].map((item, i) => (
          <div key={i} className="card p-7 border-l-4 border-accent">
            <h4 className="heading-md mb-2">{item.name}</h4>
            <p className="text-brand-700 text-sm leading-relaxed mb-3">{item.desc}</p>
            <p className="text-brand-600 text-xs mb-3"><strong>Example:</strong> {item.example}</p>
            <div className="flex items-start gap-2 text-xs text-brand-500 mb-2">
              <span><strong>Owner:</strong> {item.owner}</span>
            </div>
            <div className="flex items-start gap-2 text-xs text-brand-500">
              <span><strong>Penalty:</strong> {item.penalty}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Golden rule */}
      <div className="card p-7 border-2 border-accent/20 bg-accent-light/50 rounded-2xl mb-16 lg:mb-24">
        <h3 className="heading-md mb-3">Golden Rule</h3>
        <p className="text-brand-700 text-sm leading-relaxed mb-3">
          A target without a penalty is an <strong>SLO</strong> — an internal goal. A target with a penalty is an <strong>SLA</strong> — a client promise. Never call an SLO an SLA.
        </p>
      </div>

      {/* SLAs by project type */}
      <SectionTitle title="SLAs by Project Type (Not One-Size-Fits-All)" />
      <div className="card p-7 mb-16 lg:mb-24 overflow-x-auto">
        <table className="table w-full text-sm">
          <thead>
            <tr>
              <th className="thead text-left">Project type</th>
              <th className="thead text-left">Typical SLAs (with penalty)</th>
              <th className="thead text-left">Typical internal SLOs (no penalty)</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Website (fixed price)</td>
              <td className="py-2 text-brand-700">Milestone date: 5% of milestone fee if late</td>
              <td className="py-2 text-brand-700">Milestone on-time ≥ 90%, critical defects ≤ 3/release</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Custom software (T&M)</td>
              <td className="py-2 text-brand-700">None (best effort)</td>
              <td className="py-2 text-brand-700">Sprint velocity ≥ 80%, bug escape ≤ 5/release</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Infrastructure Model B</td>
              <td className="py-2 text-brand-700">Uptime ≥ 99.5% (5% credit), response ≤ 4 hrs (10% credit)</td>
              <td className="py-2 text-brand-700">Backup restore ≤ 4 hrs, patches ≤ 30 days</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">AI solutions</td>
              <td className="py-2 text-brand-700">API uptime ≥ 99% (5% credit)</td>
              <td className="py-2 text-brand-700">Model accuracy ≥ 90%, API latency ≤ 2s</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Education & training</td>
              <td className="py-2 text-brand-700">None (best effort)</td>
              <td className="py-2 text-brand-700">Cohort completion ≥ 70%, cert ≤ 5 days</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Maintenance retainer</td>
              <td className="py-2 text-brand-700">Response ≤ 4 business hrs (10% credit)</td>
              <td className="py-2 text-brand-700">Patches ≤ 30 days, monthly report ≤ 5 days</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* SLAs by client tier */}
      <SectionTitle title="SLAs by Client Tier" />
      <div className="card p-7 mb-16 lg:mb-24 overflow-x-auto">
        <table className="table w-full text-sm">
          <thead>
            <tr>
              <th className="thead text-left">Client tier</th>
              <th className="thead text-left">Uptime SLA</th>
              <th className="thead text-left">Response SLA</th>
              <th className="thead text-left">Delivery SLA</th>
              <th className="thead text-left">Penalty cap</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Value Builder</td>
              <td className="py-2 text-brand-700">None</td>
              <td className="py-2 text-brand-700">None</td>
              <td className="py-2 text-brand-700">None</td>
              <td className="py-2 text-brand-700">N/A</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">White Glove</td>
              <td className="py-2 text-brand-700">None</td>
              <td className="py-2 text-brand-700">≤ 4 business hrs (paid expedited)</td>
              <td className="py-2 text-brand-700">None</td>
              <td className="py-2 text-brand-700">N/A</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Elite</td>
              <td className="py-2 text-brand-700">≥ 99.5% (if Model B)</td>
              <td className="py-2 text-brand-700">≤ 2 business hours</td>
              <td className="py-2 text-brand-700">≤ 2 days late</td>
              <td className="py-2 text-brand-700">10% of monthly fee</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Signature Client</td>
              <td className="py-2 text-brand-700">≥ 99.9% (if Model B)</td>
              <td className="py-2 text-brand-700">≤ 1 business hour</td>
              <td className="py-2 text-brand-700">≤ 1 day late</td>
              <td className="py-2 text-brand-700">15% of monthly fee</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Response vs Resolution */}
      <SectionTitle title="Response vs Resolution" />
      <div className="card p-7 mb-16 lg:mb-24">
        <table className="table w-full text-sm">
          <thead>
            <tr>
              <th className="thead text-left">Metric</th>
              <th className="thead text-left">Definition</th>
              <th className="thead text-left">SLA target</th>
              <th className="thead text-left">Penalty</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Response time</td>
              <td className="py-2 text-brand-700">Time from ticket open to first human acknowledgment</td>
              <td className="py-2 text-brand-700">≤ 4 business hours</td>
              <td className="py-2 text-brand-700">10% of monthly fee</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Resolution time</td>
              <td className="py-2 text-brand-700">Time from ticket open to full fix</td>
              <td className="py-2 text-brand-700">P1: 4 hrs, P2: 1 day, P3: 3 days, P4: 1 week</td>
              <td className="py-2 text-brand-700">None (complexity-dependent)</td>
            </tr>
          </tbody>
        </table>
        <p className="text-brand-700 text-sm leading-relaxed mt-4">
          Privex Labs commits to response times (SLAs). Resolution times are internal SLOs — we aim for them, but complexity varies. Clients pay for response, not guaranteed resolution of unknown complexity.
        </p>
      </div>

      {/* Escalation */}
      <SectionTitle title="Escalation — Who to Involve, What to Do" />
      <div className="card p-7 mb-16 lg:mb-24 overflow-x-auto">
        <table className="table w-full text-sm">
          <thead>
            <tr>
              <th className="thead text-left">Severity</th>
              <th className="thead text-left">Definition</th>
              <th className="thead text-left">Response</th>
              <th className="thead text-left">Resolution</th>
              <th className="thead text-left">Who leads</th>
              <th className="thead text-left">Who to involve</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">P1 — Critical</td>
              <td className="py-2 text-brand-700">Production down, data loss, security breach</td>
              <td className="py-2 text-brand-700">Immediate (30 min)</td>
              <td className="py-2 text-brand-700">≤ 4 hours</td>
              <td className="py-2 text-brand-700">DevOps on-call</td>
              <td className="py-2 text-brand-700">PM, Tech lead, Client</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">P2 — High</td>
              <td className="py-2 text-brand-700">Major feature broken, no workaround</td>
              <td className="py-2 text-brand-700">≤ 2 business hours</td>
              <td className="py-2 text-brand-700">≤ 1 business day</td>
              <td className="py-2 text-brand-700">Tech lead</td>
              <td className="py-2 text-brand-700">Engineers, PM</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">P3 — Medium</td>
              <td className="py-2 text-brand-700">Minor bug, workaround exists</td>
              <td className="py-2 text-brand-700">≤ 4 business hours</td>
              <td className="py-2 text-brand-700">≤ 3 business days</td>
              <td className="py-2 text-brand-700">QA</td>
              <td className="py-2 text-brand-700">Engineers</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">P4 — Low</td>
              <td className="py-2 text-brand-700">Cosmetic, documentation</td>
              <td className="py-2 text-brand-700">≤ 1 business day</td>
              <td className="py-2 text-brand-700">≤ 1 week</td>
              <td className="py-2 text-brand-700">PM</td>
              <td className="py-2 text-brand-700">Designer/Engineer</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Penalty model */}
      <SectionTitle title="Penalty Model (SLA Credits)" />
      <div className="card p-7 mb-16 lg:mb-24 overflow-x-auto">
        <table className="table w-full text-sm">
          <thead>
            <tr>
              <th className="thead text-left">SLA type</th>
              <th className="thead text-left">Missed target</th>
              <th className="thead text-left">Penalty</th>
              <th className="thead text-left">Auto-applied?</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Uptime</td>
              <td className="py-2 text-brand-700">{'< 99.5% monthly'}</td>
              <td className="py-2 text-brand-700">5% of monthly fee</td>
              <td className="py-2 text-brand-700">Yes</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Response</td>
              <td className="py-2 text-brand-700">{'> 4 business hours'}</td>
              <td className="py-2 text-brand-700">10% of monthly fee</td>
              <td className="py-2 text-brand-700">Yes</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">Delivery</td>
              <td className="py-2 text-brand-700">Milestone late</td>
              <td className="py-2 text-brand-700">5% of milestone fee</td>
              <td className="py-2 text-brand-700">Yes</td>
            </tr>
          </tbody>
        </table>
        <p className="text-brand-700 text-sm leading-relaxed mt-4">
          Penalties are automatic. The client does not need to request. PM issues a credit note within 5 business days of a confirmed miss.
        </p>
      </div>

      {/* What clients see */}
      <SectionTitle title="What Clients See vs What Team Sees" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16 lg:mb-24">
        <div className="card p-7">
          <h4 className="heading-md mb-3">Client-facing (contract, proposals, reports)</h4>
          <ul className="space-y-2 text-brand-700 text-sm list-disc list-inside">
            <li>SLA targets with penalties in contract</li>
            <li>Uptime % and response times in monthly report</li>
            <li>Estimated timelines in proposals (no penalty)</li>
            <li>Final metrics in handover package</li>
          </ul>
        </div>
        <div className="card p-7">
          <h4 className="heading-md mb-3">Internal team (pipeline, SOPs)</h4>
          <ul className="space-y-2 text-brand-700 text-sm list-disc list-inside">
            <li>SLI/SLO per pipeline stage with owner</li>
            <li>Escalation path and who to involve</li>
            <li>Internal targets (no client penalty)</li>
            <li>Incident severity and response targets</li>
          </ul>
        </div>
      </div>

      {/* Related docs */}
      <SectionTitle title="Related Documents" />
      <div className="card p-7 mb-16 lg:mb-24">
        <table className="table w-full text-sm">
          <thead>
            <tr>
              <th className="thead text-left">Doc ID</th>
              <th className="thead text-left">Document</th>
              <th className="thead text-left">Relevance</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">DOC-OPS-018</td>
              <td className="py-2 text-brand-700">sli-slo-sla-framework.md</td>
              <td className="py-2 text-brand-700">This framework — definitions, three-layer model</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">DOC-OPS-019</td>
              <td className="text-brand-700">sla-matrix.md</td>
              <td className="py-2 text-brand-700">Metrics by project type and client tier</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">DOC-LEG-004</td>
              <td className="text-brand-700">sla-requirements.md</td>
              <td className="py-2 text-brand-700">Legal SLA requirements, exclusions, support plans</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">DOC-OPS-001</td>
              <td className="text-brand-700">project-delivery-sop.md</td>
              <td className="py-2 text-brand-700">Pipeline stages where SLIs/SLOs apply</td>
            </tr>
            <tr className="border-b border-brand-100">
              <td className="py-2 font-medium text-brand-900">DOC-OPS-002</td>
              <td className="text-brand-700">maintenance-sop.md</td>
              <td className="py-2 text-brand-700">Maintenance SLIs and activities</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-24 lg:mt-32 text-center">
        <Link href="/pricing" className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-lg font-medium hover:bg-accent-light transition-colors">
          Get an Estimate →
        </Link>
      </div>
    </div>
  );
}
