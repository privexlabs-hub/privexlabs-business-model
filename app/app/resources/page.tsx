import Link from "next/link";
import { SectionTitle } from "@/components/ui";

export default function ResourcesPage() {
  return (
    <div className="section">
      <SectionTitle
        title="Resources"
        description="Documentation, research and commercial reference material for the Privex Labs platform."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          {
            t: "Business model",
            d: "Hybrid model: custom development + proprietary products + recurring managed services + AI engineering.",
          },
          {
            t: "Revenue model",
            d: "One-time, recurring, usage-based and subscription revenue streams.",
          },
          {
            t: "Target markets",
            d: "Nigeria first, then Africa and international clients.",
          },
          {
            t: "Pricing assumptions",
            d: "Editable, date-versioned assumptions database with supplier cost benchmarks.",
          },
          {
            t: "Service catalogue",
            d: "Full taxonomy across five revenue divisions with attributes and pricing.",
          },
          {
            t: "Technical architecture",
            d: "Next.js, TypeScript, Tailwind, PostgreSQL, Prisma — modular monolith.",
          },
        ].map((r, i) => (
          <div key={i} className="card p-6 hover:shadow-lg transition-shadow">
            <h3 className="heading-md mb-2">{r.t}</h3>
            <p className="text-brand-700 text-sm leading-relaxed mb-4">{r.d}</p>
            <Link
              href="/contact"
              className="text-sm font-medium text-accent inline-flex items-center gap-1"
            >
              Learn more →
            </Link>
          </div>
        ))}
      </div>
      <div className="mt-16 lg:mt-20 border-t border-brand-800/10 pt-8">
        <h3 className="text-sm font-semibold text-brand-900 uppercase tracking-wider mb-4">Platform documentation</h3>
        <p className="text-brand-600 text-sm mb-4">
          Full planning deliverables live in /docs (business, research,
          catalogue, pricing, operations, legal, technical, product).
        </p>
      </div>
    </div>
  );
}
