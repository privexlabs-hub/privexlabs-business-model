import Link from "next/link";

export default function ClientArchetypesPage() {
  return (
    <div className="section max-w-5xl mx-auto">
      <SectionTitle
        title="Client Archetypes — Internal Reference"
        description="Not every client is the same. This internal page helps the team identify client types early, apply the right engagement model, and protect team mental bandwidth."
      />

      <div className="card p-7 mb-16 lg:mb-24 bg-hary-50 border border-hary-100">
        <h3 className="heading-md mb-4">⚠️ Internal Use Only</h3>
        <p className="text-hary-700 text-sm leading-relaxed mb-4">
          Client-facing materials never use these archetype names. Clients are always addressed with respect and professionalism regardless of classification.
        </p>
        <ul className="space-y-2 text-hary-700 text-sm list-disc list-inside mb-4">
          <li>Identify which archetype a client belongs to from first contact</li>
          <li>Apply the right engagement model, pricing tier, and communication style</li>
          <li>Protect team mental bandwidth while delivering consistent value</li>
          <li>Route each client through the right onboarding, delivery, and exit path</li>
        </ul>
      </div>

      {/* Archetype cards */}
      <SectionTitle title="The Four Client Archetypes" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16 lg:mb-24">
        {[
          {
            name: "Value Builder",
            badge: "Tier 1 · Starter / Growth",
            desc: "Price-motivated clients who want maximum value at minimum cost. They ask 'which one is the cheapest?' Clear, itemised pricing with visible upgrade paths.",
            color: "text-hary-600 border-hary-200",
            traits: [
              "Motivation: Price, value-for-money, risk reduction",
              "Decision style: Comparative, cautious",
              "Risk: Can consume support time if boundaries unclear",
              "Opportunity: Can graduate to Elite or Signature Client",
            ],
          },
          {
            name: "White Glove",
            badge: "Tier 2 · Premium Pricing",
            desc: "Demanding, indecisive, impatient, overly critical. Nothing satisfies them. Internal name only — never disclosed to client. Boundaries are essential.",
            color: "text-hary-800 border-hary-300",
            traits: [
              "Motivation: Control, perfection, being heard",
              "Decision style: Indecisive, changes mind frequently",
              "Risk: High mental bandwidth consumption, team burnout",
              "Opportunity: Managed with rigid boundaries, paid revisions",
            ],
          },
          {
            name: "Elite",
            badge: "Tier 3 · Premium",
            desc: "Done the research. Knows exactly how many pages, features, components. Appreciates expertise, expects strategic thinking and professionalism.",
            color: "text-hary-700 border-hary-200",
            traits: [
              "Motivation: Quality, expertise, strategic outcomes",
              "Decision style: Decisive, informed, specific",
              "Risk: High expectations for quality and timeliness",
              "Opportunity: Ideal long-term client, referrals, repeat business",
            ],
          },
          {
            name: "Signature Client",
            badge: "Tier 4 · VIP",
            desc: "Buys because of emotion and status. Wants personalised stuff, ease, exclusivity. White-glove service, custom branding, premium experiences.",
            color: "text-hary-900 border-hary-200",
            traits: [
              "Motivation: Status, emotion, personalisation, ease",
              "Decision style: Emotional, fast when inspired",
              "Risk: High service expectations",
              "Opportunity: Highest revenue per project, brand prestige",
            ],
          },
        ].map((a, i) => (
          <div key={i} className={`card p-7 border-l-4 ${a.color.split(' ')[1] === 'border-hary-200' ? 'border-l-hary-200' : a.color.split(' ')[1] === 'border-hary-300' ? 'border-l-hary-300' : 'border-l-hary-400'}`}>
            <div className="flex items-start gap-2 mb-3">
              <span className={`badge badge-outline text-xs ${a.color}`}>{a.badge}</span>
            </div>
            <h4 className="heading-md mb-2">{a.name}</h4>
            <p className="text-hary-700 text-sm leading-relaxed mb-4">{a.desc}</p>
            <ul className="space-y-1 text-hary-600 text-xs list-disc list-inside">
              {a.traits.map((t, j) => (
                <li key={j}>{t}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Identification matrix */}
      <SectionTitle title="How to Identify at First Contact" />
      <div className="card p-7 mb-16 lg:mb-24 overflow-x-auto">
        <table className="table w-full text-sm">
          <thead>
            <tr>
              <th className="thead text-left">Signal</th>
              <th className="thead text-left">Value Builder</th>
              <th className="thead text-left">White Glove</th>
              <th className="thead text-left">Elite</th>
              <th className="thead text-left">Signature Client</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">First question</td>
              <td className="py-2 text-hary-700">"How much?" / "What's cheapest?"</td>
              <td className="py-2 text-hary-700">"Why is it so expensive?"</td>
              <td className="py-2 text-hary-700">"How many pages/features?"</td>
              <td className="py-2 text-hary-700">"Can you customise this?"</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Budget discussion</td>
              <td className="py-2 text-hary-700">Wants to minimise</td>
              <td className="py-2 text-hary-700">Resists price</td>
              <td className="py-2 text-hary-700">Expects to pay for quality</td>
              <td className="py-2 text-hary-700">Willing to pay for exclusivity</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Decision speed</td>
              <td className="py-2 text-hary-700">Cautious, compares</td>
              <td className="py-2 text-hary-700">Indecisive, changes mind</td>
              <td className="py-2 text-hary-700">Decisive, informed</td>
              <td className="py-2 text-hary-700">Fast when inspired</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Revision requests</td>
              <td className="py-2 text-hary-700">Few, within scope</td>
              <td className="py-2 text-hary-700">Many, beyond scope</td>
              <td className="py-2 text-hary-700">Few, well-specified</td>
              <td className="py-2 text-hary-700">Custom, personalised</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Communication tone</td>
              <td className="py-2 text-hary-700">Polite, cost-focused</td>
              <td className="py-2 text-hary-700">Critical, urgent</td>
              <td className="py-2 text-hary-700">Professional, respectful</td>
              <td className="py-2 text-hary-700">Expects VIP treatment</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Engagement rules */}
      <SectionTitle title="Engagement Rules by Archetype" />
      <div className="card p-7 mb-16 lg:mb-24 overflow-x-auto">
        <table className="table w-full text-sm">
          <thead>
            <tr>
              <th className="thead text-left">Rule</th>
              <th className="thead text-left">Value Builder</th>
              <th className="thead text-left">White Glove</th>
              <th className="thead text-left">Elite</th>
              <th className="thead text-left">Signature Client</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Deposit</td>
              <td className="py-2 text-hary-700">Yes (standard %)</td>
              <td className="py-2 text-hary-700">Yes (higher %)</td>
              <td className="py-2 text-hary-700">Yes (standard %)</td>
              <td className="py-2 text-hary-700">Yes (premium %)</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Revisions</td>
              <td className="py-2 text-hary-700">1 round</td>
              <td className="py-2 text-hary-700">1 round, then paid</td>
              <td className="py-2 text-hary-700">2 rounds</td>
              <td className="py-2 text-hary-700">Unlimited within scope</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Meetings</td>
              <td className="py-2 text-hary-700">Scheduled only</td>
              <td className="py-2 text-hary-700">Scheduled only, async-first</td>
              <td className="py-2 text-hary-700">Scheduled, respectful</td>
              <td className="py-2 text-hary-700">Concierge, flexible</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Response time</td>
              <td className="py-2 text-hary-700">24 hours</td>
              <td className="py-2 text-hary-700">4 business hours (paid expedited)</td>
              <td className="py-2 text-hary-700">24 hours</td>
              <td className="py-2 text-hary-700">4 business hours</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Audit fee</td>
              <td className="py-2 text-hary-700">Always charged</td>
              <td className="py-2 text-hary-700">Always charged (2x)</td>
              <td className="py-2 text-hary-700">Always charged</td>
              <td className="py-2 text-hary-700">Always charged</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Core principles */}
      <SectionTitle title="Core Principles" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16 lg:mb-24">
        {[
          {
            title: "Everything Has a Price",
            desc: "Nothing is free. Audits, consultations, discovery, emergency calls — all charged. See DOC-OPS-014.",
          },
          {
            "title": "Just Because They Pay Doesn't Mean We Accept",
            "desc": "Just because a client is willing to pay doesn't mean Privex Labs is willing to accept them. See DOC-OPS-015.",
          },
          {
            title: "Treat Them Big, They Feel Big",
            "desc": "Signature clients receive white-glove treatment from first contact. Quality attracts quality.",
          },
        ].map((p, i) => (
          <div key={i} className="card p-6">
            <h4 className="heading-md mb-3">{p.title}</h4>
            <p className="text-hary-700 text-sm">{p.desc}</p>
          </div>
        ))}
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
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">DOC-OPS-013</td>
              <td className="py-2 text-hary-700">client-archetypes.md</td>
              <td className="py-2 text-hary-700">This document — client classification system</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">DOC-OPS-014</td>
              <td className="text-hary-700">pricing-clarity-framework.md</td>
              <td className="py-2 text-hary-700">Everything has a price, including audits</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">DOC-OPS-015</td>
              <td className="text-hary-700">client-firing-policy.md</td>
              <td className="py-2 text-hary-700">When and how to fire troublesome clients</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">DOC-OPS-016</td>
              <td className="text-hary-700">lead-generation-pipeline.md</td>
              <td className="py-2 text-hary-700">Constant lead flow, calendar, booking system</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">DOC-OPS-017</td>
              <td className="text-hary-700">client-tier-management.md</td>
              <td className="py-2 text-hary-700">Rewarding good clients, managing difficult ones</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">DOC-OPS-011</td>
              <td className="text-hary-700">client-lifecycle.md</td>
              <td className="py-2 text-hary-700">New/existing/returning client scenarios</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-24 lg:mt-32 text-center">
        <Link href="/pricing" className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-lg font-medium hover:bg-accent-light transition-colors">
          Open Pricing Configurator →
        </Link>
      </div>
    </div>
  );
}

// Re-export SectionTitle to avoid import issues
import { SectionTitle } from "@/components/ui";
