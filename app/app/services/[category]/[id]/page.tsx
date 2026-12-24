import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionTitle, Button } from "@/components/ui";
import { SERVICES, getService, CATEGORIES, ngnToUsd } from "@/lib/services";

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    category: service.category,
    id: service.id,
  }));
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ category: string; id: string }>;
}) {
  const { category: categoryKey, id } = await params;
  const service = getService(id);
  const category = CATEGORIES.find((c) => c.key === categoryKey);

  if (!service || !category) {
    notFound();
  }

  return (
    <div className="section">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-xs text-brand-500">
          <span className="flex items-center gap-1">
            <span>Services</span> / <span>{category.name}</span> / <span>{service.name}</span>
          </span>
        </nav>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left column: hero + problem */}
          <div className="lg:col-span-2 space-y-10">
            <div>
              <span className="badge badge-soft inline-block mb-3">{category.name}</span>
              <h1 className="heading-lg mb-4">{service.name}</h1>
              <p className="text-lg text-brand-700 leading-relaxed">{service.tagline}</p>
              <div className="flex items-start gap-4 mt-6">
                <div className="flex flex-col gap-1">
                  <span className="text-2xl font-bold text-brand-900">₦{service.startingPriceNGN.toLocaleString()}</span>
                  <span className="text-sm text-brand-500">starting (estimate)</span>
                </div>
                <div className="flex flex-col gap-1 ml-4">
                  <span className="text-2xl font-bold text-brand-900">${service.startingPriceUSD.toLocaleString()}</span>
                  <span className="text-sm text-brand-500">USD starting (estimate)</span>
                </div>
              </div>
              <div className="mt-6 flex gap-3">
                <Button href="/pricing" asChild>
                  Get an Estimate
                </Button>
                <Link href="/contact" className="btn-outline">
                  Ask a Question
                </Link>
              </div>
              <p className="mt-4 text-xs text-brand-500">
                Prices are starting estimates, not guaranteed quotations. Final
                price confirmed after discovery. Currency rate ₦{1500} = $1
                (placeholder — requires validation).
              </p>
            </div>

            <div className="card p-6">
              <h2 className="heading-md mb-4">What it involves</h2>
              <p className="text-brand-700 leading-relaxed mb-6">{service.description}</p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-sm font-semibold text-brand-900 uppercase tracking-wider mb-3">Business problems solved</h3>
                  <ul className="space-y-2 text-brand-700 text-sm">
                    {service.problemsSolved.map((p, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-accent font-bold">✓</span> {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-brand-900 uppercase tracking-wider mb-3">Ideal customer</h3>
                  <p className="text-brand-700 text-sm leading-relaxed">{service.idealCustomer}</p>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-sm font-semibold text-brand-900 uppercase tracking-wider mb-3">Implementation methods</h3>
                <div className="flex flex-wrap gap-2">
                  {service.implementationMethods.map((m, i) => (
                    <span key={i} className="badge badge-outline">{m}</span>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-sm font-semibold text-brand-900 uppercase tracking-wider mb-3">Technology options</h3>
                <p className="text-brand-700 text-sm">{service.technologyOptions.join(", ")}.</p>
              </div>

              <div className="mb-8">
                <h3 className="text-sm font-semibold text-brand-900 uppercase tracking-wider mb-3">Estimated timeline</h3>
                <p className="text-brand-700 text-sm">{service.estimatedTimeline}</p>
              </div>

              <div className="mb-8">
                <h3 className="text-sm font-semibold text-brand-900 uppercase tracking-wider mb-3">Deliverables</h3>
                <ul className="space-y-2 text-brand-700 text-sm list-disc list-inside">
                  {service.deliverables.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>

              <div className="mb-8">
                <h3 className="text-sm font-semibold text-brand-900 uppercase tracking-wider mb-3">Exclusions</h3>
                <p className="text-brand-700 text-sm leading-relaxed">{service.exclusions.join("; ")}.</p>
              </div>

              <div className="mb-8">
                <h3 className="text-sm font-semibold text-brand-900 uppercase tracking-wider mb-3">Client responsibilities</h3>
                <ul className="space-y-2 text-brand-700 text-sm list-disc list-inside">
                  {service.clientResponsibilities.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Optional features */}
            <div className="card p-6">
              <h2 className="heading-md mb-4">Optional features</h2>
              <p className="text-brand-600 text-sm mb-6">Add-ons that change the one-time and/or recurring price.</p>
              <div className="space-y-3">
                {service.optionalFeatures.map((f) => (
                  <div key={f.id} className="flex items-center justify-between p-3 rounded-lg border border-brand-800/10 bg-brand-50/30">
                    <div>
                      <span className="text-sm font-medium text-brand-900">{f.name}</span>
                      {f.priceImpact > 0 && (
                        <span className="ml-2 text-xs font-bold text-accent">+₦{f.priceImpact.toLocaleString()}</span>
                      )}
                    </div>
                    {f.recurringImpact > 0 && (
                      <span className="text-xs font-bold text-brand-600">+₦{f.recurringImpact.toLocaleString()}/mo</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: pricing card, risks, ownership */}
          <div className="lg:col-span-1 space-y-6">
            <div className="card p-6 sticky top-6">
              <h3 className="text-sm font-semibold text-brand-900 uppercase tracking-wider mb-4">Implementation fee</h3>
              <div className="mb-4">
                <span className="text-3xl font-bold text-brand-900">₦{service.startingPriceNGN.toLocaleString()}</span>
                <span className="text-brand-500"> (from, estimate)</span>
              </div>
              <p className="text-xs text-brand-500 mb-4">Estimated timeline: {service.estimatedTimeline}</p>
              <h3 className="text-sm font-semibold text-brand-900 uppercase tracking-wider mb-2">Recurring (per month)</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-xl font-bold text-brand-900">₦{service.recurringCostsNGN.toLocaleString()}</span>
                <span className="text-brand-500">/month (est.)</span>
              </div>
              <p className="text-xs text-brand-500 mb-6">Hosting, maintenance, monitoring — disclosed up front.</p>
              <Button className="w-full mb-4" href="/pricing" asChild>
                Configure this service
              </Button>
              <div className="space-y-2 pt-4 border-t border-brand-800/10">
                {service.ownershipOptions.map((o, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-brand-700">
                    <span className="text-accent font-bold">✓</span> {o}
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-6">
              <h3 className="text-sm font-semibold text-brand-900 uppercase tracking-wider mb-3">Risks & limitations</h3>
              <ul className="space-y-2 text-brand-700 text-sm list-disc list-inside">
                {service.risks.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>

            <div className="card p-6">
              <h3 className="text-sm font-semibold text-brand-900 uppercase tracking-wider mb-3">Security considerations</h3>
              <ul className="space-y-2 text-brand-700 text-sm list-disc list-inside">
                {service.securityConsiderations.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="card p-6">
              <h3 className="text-sm font-semibold text-brand-900 uppercase tracking-wider mb-3">Ownership options</h3>
              <ul className="space-y-2 text-brand-700 text-sm list-disc list-inside">
                {service.ownershipOptions.map((o, i) => (
                  <li key={i}>{o}</li>
                ))}
              </ul>
            </div>

            <div className="card p-6">
              <h3 className="text-sm font-semibold text-brand-900 uppercase tracking-wider mb-3">FAQs</h3>
              <div className="space-y-4">
                {service.faqs.map((f, i) => (
                  <div key={i} className="border-b border-brand-800/5 pb-3 last:border-0 last:pb-0">
                    <p className="text-sm font-medium text-brand-900">{f.q}</p>
                    <p className="text-sm text-brand-600 mt-1">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
