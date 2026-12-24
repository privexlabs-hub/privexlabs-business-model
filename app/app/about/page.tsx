import Link from "next/link";
import { SectionTitle, Button, FeatureGrid } from "@/components/ui";

export default function AboutPage() {
  return (
    <div className="section">
      <SectionTitle
        title="About Privex Labs"
        description="A software & AI engineering company serving Nigerian, African and international clients."
      />

      <div className="mb-20 lg:mb-28">
        <div className="container grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h2 className="heading-lg mb-4">Not a conventional agency</h2>
            <p className="text-brand-700 leading-relaxed mb-6">
              We don't build websites and disappear. Privex Labs is a
              long-term engineering partner: we design, build, operate,
              maintain and secure the systems we deliver, and we remain
              commercially engaged through the full lifecycle.
            </p>
            <p className="text-brand-700 leading-relaxed mb-8">
              Our hybrid model combines custom software development,
              proprietary products, recurring managed services and specialist
              AI engineering — so clients pay for outcomes, not just a launch.
            </p>
            <ul className="space-y-3 text-brand-700">
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold">✓</span>
                Transparent, configurable pricing
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold">✓</span>
                Recurring costs disclosed up front
              </li>
              <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">✓</span>
                Risks, ownership and exit explained per service
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold">✓</span>
                No hidden fees, no fake testimonials
              </li>
            </ul>
          </div>
          <div className="card p-8">
            <h3 className="heading-md mb-4">Our commercial model</h3>
            <FeatureGrid
              items={[
                {
                  title: "Custom development",
                  description:
                    "One-time project revenue, milestone-based pricing.",
                },
                {
                  title: "Managed services",
                  description:
                    "Recurring hosting, maintenance, security and support.",
                },
                {
                  title: "AI engineering",
                  description:
                    "Intelligent agents and AI systems with usage-based pricing.",
                },
                {
                  title: "Proprietary SaaS",
                  description:
                    "Path from repeated client work to commercial products.",
                },
              ]}
            />
          </div>
        </div>
      </div>

      <div className="border-t border-brand-800/10 pt-16 lg:pt-24">
        <div className="container">
          <h2 className="heading-lg text-center mb-12">Who we serve</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            {[
              "Small businesses",
              "SMEs",
              "Startups",
              "Marketing agencies",
              "Professional services",
              "Enterprises",
            ].map((a) => (
              <div key={a} className="p-4 rounded-lg border border-brand-800/10 bg-brand-50/30 text-sm font-medium text-brand-700">
                {a}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
