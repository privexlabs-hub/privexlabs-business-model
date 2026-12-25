import Link from "next/link";
import { SectionTitle, FeatureGrid, Button } from "@/components/ui";

export default function OwnershipPage() {
  return (
    <div className="section">
      <div className="text-center mb-20 lg:mb-28">
        <span className="badge badge-soft mb-4 inline-block">Ownership</span>
        <h1 className="heading-xl mb-6">You Own Everything. We Help You Build It.</h1>
        <p className="subtitle mb-10">
          Most agencies keep your domain, hosting, source code and payment
          accounts in their name — then hold them hostage when the relationship
          ends. Privex Labs doesn't. You register and own every digital asset.
          We're invited as collaborators with limited access, never as owners.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24 lg:mb-32">
        <div className="card p-7">
          <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent font-bold mb-4">🔑</div>
          <h3 className="heading-md mb-3">You register the domain</h3>
          <p className="text-brand-700 text-sm leading-relaxed">
            Your domain is registered in your name, under your email. We advise
            on DNS but never hold registrar credentials.
          </p>
        </div>
        <div className="card p-7">
          <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent font-bold mb-4">💻</div>
          <h3 className="heading-md mb-3">You own the code repository</h3>
          <p className="text-brand-700 text-sm leading-relaxed">
            Your GitHub repository is in your account. We're collaborators — you
            can remove us anytime and the code stays yours.
          </p>
        </div>
        <div className="card p-7">
          <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent font-bold mb-4">☁️</div>
          <h3 className="heading-md mb-3">You own the infrastructure</h3>
          <p className="text-brand-700 text-sm leading-relaxed">
            Hosting, cloud, and server accounts are yours (or managed by us with
            full transparency under Model B). You pay the bills directly.
          </p>
        </div>
      </div>

      <SectionTitle
        title="Why ownership matters"
        description="When you own your assets, you can fire us and take everything with you. No hostage situations. No black boxes."
      />
      <FeatureGrid
        items={[
          {
            title: "No domain hostage",
            description:
              "If a developer registers your domain in their name, reclaiming it can take months of UDRP disputes. With Privex Labs, it's yours from day one.",
          },
          {
            title: "No code black box",
            description:
              "Your code lives in your GitHub repository with full commit history. You can clone, fork, or move it to another developer anytime.",
          },
          {
            title: "No infrastructure lock-in",
            description:
              "Your AWS, Vercel, DigitalOcean or Hetzner account is in your name. We configure and deploy; you own and pay.",
          },
          {
            title: "No payment gateway capture",
            description:
              "Your Paystack, Flutterwave or Stripe merchant account is registered to your business with your KYC. We only integrate the API.",
          },
          {
            title: "No recovery dead end",
            description:
              "We provide a Recovery Pack at handover with every account, recovery code location and step to revoke our access.",
          },
          {
            title: "Students own course code too",
            description:
              "If you pay for a kit, template, tutorial or bootcamp project, you receive the repository access or download. We don't hold the only copy.",
          },
        ]}
      />

      <div className="mt-24 lg:mt-32 rounded-2xl bg-brand-900 p-10 lg:p-16 text-white overflow-hidden relative">
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Ready to own your digital assets?</h2>
          <p className="text-brand-200 mb-8 leading-relaxed">
            Start with a transparent project estimate, or explore our education
            and community plans — all with clear ownership terms.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild href="/pricing">
              Get a Project Estimate
            </Button>
            <Button asChild href="/services" className="btn-outline">
              View All Services
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
